import { Repository } from 'typeorm';
import { AppDataSource } from '../config/database.config';
import { CourseEntity } from '../entities/Course.entity';
import { ICourseRepository } from '../../../domain/repositories/ICourseRepository';
import { Course } from '../../../domain/entities/Course';

interface LessonCountRow {
  courseId: string;
  order: number;
  isFree: boolean;
  durationSeconds: number | null;
}

export class CourseRepository implements ICourseRepository {
  private repository: Repository<CourseEntity>;

  constructor() {
    this.repository = AppDataSource.getRepository(CourseEntity);
  }

  async create(course: Course): Promise<Course> {
    const entity = this.toEntity(course);
    const saved = await this.repository.save(entity);
    return this.toDomain(saved);
  }

  async findById(id: string): Promise<Course | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findAll(isActive?: boolean): Promise<Course[]> {
    const where = isActive !== undefined ? { isActive } : {};
    const entities = await this.repository.find({
      where,
      order: { order: 'ASC' }
    });
    return entities.map(e => this.toDomain(e));
  }

  async findAllWithLessonCounts(isActive?: boolean): Promise<(Course & { lessonCount: number; freeLessonTotal: number; totalDurationSeconds: number })[]> {
    const where: any = {};
    if (isActive !== undefined) where.isActive = isActive;

    const [entities, lessonRows] = await Promise.all([
      this.repository.find({ where, order: { order: 'ASC' } }),
      this.repository.manager.query(
        `SELECT "courseId", "order", "isFree", "durationSeconds" FROM "lessons"`
      ) as Promise<LessonCountRow[]>,
    ]);

    const lessonsByCourse = new Map<string, LessonCountRow[]>();
    for (const row of lessonRows) {
      const list = lessonsByCourse.get(row.courseId) || [];
      list.push(row);
      lessonsByCourse.set(row.courseId, list);
    }

    return entities.map(e => {
      const lessons = lessonsByCourse.get(e.id) || [];
      return {
        ...this.toDomain(e),
        lessonCount: lessons.length,
        freeLessonTotal: lessons.filter((l) => l.isFree || l.order <= (e.freeLessonCount || 0)).length,
        totalDurationSeconds: lessons.reduce((sum, l) => sum + (l.durationSeconds || 0), 0)
      };
    });
  }

  async findProgressSummaryForUser(userId: string): Promise<{ courseId: string; totalLessons: number; completedLessons: number }[]> {
    const rows: { courseId: string; totalLessons: string; completedLessons: string }[] = await this.repository.manager.query(
      `SELECT e."courseId",
              (SELECT COUNT(*) FROM "lessons" l WHERE l."courseId" = e."courseId") AS "totalLessons",
              (SELECT COUNT(DISTINCT p."lessonId") FROM "progress" p
                 JOIN "lessons" l ON l."id" = p."lessonId"
                WHERE p."userId" = $1 AND l."courseId" = e."courseId" AND p."isCompleted" = true) AS "completedLessons"
         FROM "enrollments" e
        WHERE e."userId" = $1`,
      [userId]
    );
    return rows.map((r) => ({
      courseId: r.courseId,
      totalLessons: Number(r.totalLessons) || 0,
      completedLessons: Number(r.completedLessons) || 0,
    }));
  }

  async update(course: Course): Promise<Course> {
    const entity = this.toEntity(course);
    const saved = await this.repository.save(entity);
    return this.toDomain(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.delete(id);
    return result.affected !== 0;
  }

  private toDomain(entity: CourseEntity): Course {
    return new Course(
      entity.id,
      entity.title,
      entity.description,
      entity.icon,
      entity.isActive,
      entity.freeLessonCount,
      entity.order,
      entity.createdAt,
      entity.updatedAt,
      entity.coverImageUrl ?? null,
      entity.overview ?? null
    );
  }

  private toEntity(course: Course): CourseEntity {
    const entity = new CourseEntity();
    entity.id = course.id;
    entity.title = course.title;
    entity.description = course.description;
    entity.icon = course.icon;
    entity.isActive = course.isActive;
    entity.freeLessonCount = course.freeLessonCount;
    entity.order = course.order;
    entity.coverImageUrl = course.coverImageUrl ?? null;
    entity.overview = course.overview ?? null;
    entity.createdAt = course.createdAt;
    entity.updatedAt = course.updatedAt;
    return entity;
  }
}