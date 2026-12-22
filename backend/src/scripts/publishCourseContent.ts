import 'reflect-metadata';
import 'dotenv/config';
import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { AppDataSource } from '../infrastructure/database/config/database.config';
import { CourseEntity } from '../infrastructure/database/entities/Course.entity';
import { LessonEntity } from '../infrastructure/database/entities/Lesson.entity';
import { LessonType } from '../domain/entities/Lesson';
import { S3StorageService } from '../infrastructure/services/S3StorageService';
import { COURSE_CONTENT, CourseContent } from './courseContent.data';

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const activate = args.includes('--activate');
const only = args.find((a) => a.startsWith('--only='))?.slice('--only='.length).split(',');
const [videoRoot, imageRoot] = args.filter((a) => !a.startsWith('--'));
const selected = COURSE_CONTENT.filter((c) => !only || only.includes(c.slug));
const ffprobe = process.env.FFPROBE_PATH || 'ffprobe';
const storage = new S3StorageService();

const two = (n: number) => String(n).padStart(2, '0');
const newId = () => `${Date.now()}-${Math.random().toString(36).substring(2, 10)}`;
const videoFile = (c: CourseContent, n: number) => path.join(videoRoot, `${c.folderPrefix}${two(n)}`, 'out', 'video.mp4');
const thumbFile = (c: CourseContent, n: number) => path.join(imageRoot, c.slug, `lesson-${two(n)}.webp`);
const coverFile = (c: CourseContent) => path.join(imageRoot, c.slug, 'cover.webp');

function seconds(file: string): number {
  const out = execFileSync(ffprobe, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { encoding: 'utf8' });
  const value = Math.round(Number(out.trim()));
  if (!value) throw new Error(`Cannot read the length of ${file}`);
  return value;
}

async function upload(file: string, folder: string, name: string, mimeType: string): Promise<string> {
  const { url } = await storage.uploadCommunityMedia('admin', { buffer: fs.readFileSync(file), filename: path.basename(file), mimeType }, folder, name);
  return url;
}

async function inBatches<T, R>(items: T[], size: number, run: (item: T, index: number) => Promise<R>): Promise<R[]> {
  const results: R[] = [];
  for (let start = 0; start < items.length; start += size) {
    results.push(...await Promise.all(items.slice(start, start + size).map((item, i) => run(item, start + i))));
  }
  return results;
}

function checkFiles(course: CourseContent) {
  for (let n = 1; n <= course.lessonCount; n++) {
    for (const file of [videoFile(course, n), thumbFile(course, n)]) {
      if (!fs.existsSync(file)) throw new Error(`Missing ${file}`);
    }
  }
  if (course.create && !fs.existsSync(coverFile(course))) throw new Error(`Missing ${coverFile(course)}`);
}

async function createCourse(content: CourseContent): Promise<CourseEntity> {
  const seed = content.create;
  if (!seed) throw new Error(`「${content.title}」 is not in the database and has no lesson list to create it from.`);
  const { id } = seed;
  const coverImageUrl = await upload(coverFile(content), `course-covers/${id}`, `cover-${Date.now()}`, 'image/webp');
  const lessons = await inBatches(seed.lessons, 6, async ([title, description], i): Promise<Partial<LessonEntity>> => {
    const contentUrl = await upload(videoFile(content, i + 1), `courses/${content.slug}`, `lesson-${two(i + 1)}`, 'video/mp4');
    console.log(`  uploaded video ${i + 1}/${seed.lessons.length}`);
    return {
      id: `${newId()}${two(i + 1)}`,
      courseId: id,
      title,
      description,
      order: i + 1,
      lessonType: LessonType.VIDEO,
      contentUrl,
      contentData: null,
      audioFiles: '',
      resources: '',
      requiresReflection: false,
      isFree: seed.freeLessons.includes(i + 1),
      passingScore: null,
    };
  });
  return AppDataSource.transaction(async (manager) => {
    const course = await manager.save(CourseEntity, {
      id,
      title: content.title,
      description: seed.description,
      icon: seed.icon,
      isActive: false,
      freeLessonCount: 0,
      order: seed.order,
      coverImageUrl,
      overview: content.overview,
    });
    await manager.save(LessonEntity, lessons);
    return course as CourseEntity;
  });
}

async function publish(content: CourseContent) {
  const courses = AppDataSource.getRepository(CourseEntity);
  const lessonRepo = AppDataSource.getRepository(LessonEntity);
  let course = await courses.findOne({ where: { title: content.title } });

  if (dry) {
    console.log(`${course ? 'would update' : 'would create'} 「${content.title}」 (${content.lessonCount} lessons)`);
    if (!course) return;
  } else if (!course) {
    course = await createCourse(content);
    console.log(`created 「${content.title}」 (${course.id}), hidden until --activate`);
  }

  const lessons = await lessonRepo.find({ where: { courseId: course.id }, order: { order: 'ASC' } });
  if (lessons.length !== content.lessonCount || lessons.some((l, i) => l.order !== i + 1)) {
    throw new Error(`「${content.title}」 has ${lessons.length} lessons, expected ${content.lessonCount} in order; not touching it.`);
  }
  if (dry) return;

  const version = Date.now();
  await inBatches(lessons, 6, async (lesson) => {
    const thumbnailUrl = await upload(thumbFile(content, lesson.order), `lesson-thumbnails/${content.slug}`, `lesson-${two(lesson.order)}-${version}`, 'image/webp');
    await lessonRepo.update(lesson.id, { thumbnailUrl, durationSeconds: seconds(videoFile(content, lesson.order)) });
  });
  await courses.update(course.id, { overview: content.overview as any });
  console.log(`updated 「${content.title}」: page text, ${lessons.length} thumbnails and lengths`);
}

async function main() {
  await AppDataSource.initialize();
  try {
    if (activate) {
      for (const content of selected.filter((c) => c.create)) {
        const result = await AppDataSource.getRepository(CourseEntity).update({ title: content.title }, { isActive: true });
        console.log(`「${content.title}」: ${result.affected ? 'visible' : 'not found'}`);
      }
      return;
    }
    if (!videoRoot || !imageRoot) throw new Error('usage: publishCourseContent <videos folder> <images folder> [--only=slug,slug] [--dry] | --activate');
    selected.forEach(checkFiles);
    for (const content of selected) await publish(content);
    console.log(dry ? 'Dry run: nothing was changed.' : 'Done. For a new course run video:hls next, then this script with --activate.');
  } finally {
    await AppDataSource.destroy();
  }
}

main().catch((e) => { console.error('Failed:', e.message); process.exit(1); });
