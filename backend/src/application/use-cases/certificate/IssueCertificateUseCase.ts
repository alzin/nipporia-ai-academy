import { randomInt } from 'crypto';
import { Certificate } from '../../../domain/entities/Certificate';
import { ICertificateRepository } from '../../../domain/repositories/ICertificateRepository';
import { ICourseRepository } from '../../../domain/repositories/ICourseRepository';
import { ILessonRepository } from '../../../domain/repositories/ILessonRepository';
import { IProgressRepository } from '../../../domain/repositories/IProgressRepository';

export const COURSE_NOT_FINISHED_ERROR = 'COURSE_NOT_FINISHED';
export const INVALID_NAME_ERROR = 'INVALID_NAME';
export const MAX_NAME_LENGTH = 40;

const ID_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const randomBlock = (length: number) =>
  Array.from({ length }, () => ID_ALPHABET[randomInt(ID_ALPHABET.length)]).join('');

const normalizeName = (value: unknown) =>
  typeof value === 'string'
    ? value.replace(/[\p{Cc}\p{Cf}]/gu, '').replace(/\s+/g, ' ').trim()
    : '';

export class IssueCertificateUseCase {
  constructor(
    private certificateRepository: ICertificateRepository,
    private courseRepository: ICourseRepository,
    private lessonRepository: ILessonRepository,
    private progressRepository: IProgressRepository
  ) {}

  async execute(request: { userId: string; courseId: string; recipientName: unknown }): Promise<Certificate> {
    const { userId, courseId } = request;

    const existing = await this.certificateRepository.findByUserAndCourse(userId, courseId);
    if (existing) return existing;

    const recipientName = normalizeName(request.recipientName);
    if (!recipientName || Array.from(recipientName).length > MAX_NAME_LENGTH) {
      throw new Error(INVALID_NAME_ERROR);
    }

    const course = await this.courseRepository.findById(courseId);
    if (!course || !course.isActive) {
      throw new Error('Course not found');
    }

    const [lessons, progress] = await Promise.all([
      this.lessonRepository.findByCourseId(courseId),
      this.progressRepository.findByUserAndCourse(userId, courseId),
    ]);
    const completed = new Set(progress.filter((p) => p.isCompleted).map((p) => p.lessonId));
    if (lessons.length === 0 || lessons.some((lesson) => !completed.has(lesson.id))) {
      throw new Error(COURSE_NOT_FINISHED_ERROR);
    }

    return this.certificateRepository.createIfAbsent(
      new Certificate(
        `NAA-${randomBlock(5)}-${randomBlock(5)}`,
        userId,
        courseId,
        recipientName,
        course.title,
        lessons.length,
        new Date()
      )
    );
  }
}
