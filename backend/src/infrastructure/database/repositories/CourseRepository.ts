// backend/src/infrastructure/database/repositories/CourseRepository.ts
import { Repository } from 'typeorm';
import { AppDataSource } from '../config/database.config';
import { CourseEntity } from '../entities/Course.entity';
import { ICourseRepository } from '../../../domain/repositories/ICourseRepository';
import { Course } from '../../../domain/entities/Course';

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

  /** Courses with their lesson count and how many lessons anyone can watch (isFree or order <= freeLessonCount). */
  async findAllWithLessonCounts(isActive?: boolean): Promise<(Course & { lessonCount: number; freeLessonTotal: number })[]> {
    const where: any = {};
    if (isActive !== undefined) where.isActive = isActive;

    // Two small queries side by side. This used to load every lesson with all its columns
    // (slides, quiz data, ...) just to count them.
    const [entities, lessonRows] = await Promise.all([
      this.repository.find({ where, order: { order: 'ASC' } }),
      this.repository.manager.query(
        `SELECT "courseId", "order", "isFree" FROM "lessons"`
      ) as Promise<{ courseId: string; order: number; isFree: boolean }[]>,
    ]);

    const lessonsByCourse = new Map<string, { order: number; isFree: boolean }[]>();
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
        freeLessonTotal: lessons.filter((l) => l.isFree || l.order <= (e.freeLessonCount || 0)).length
      };
    });
  }

  /**
   * For each course the user is enrolled in: how many lessons it has and how many the user has
   * completed. One query, in place of the course list page asking for every course's full lesson list.
   */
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
      entity.coverImageUrl ?? null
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
    entity.createdAt = course.createdAt;
    entity.updatedAt = course.updatedAt;
    return entity;
  }
}