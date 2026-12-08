// backend/src/application/use-cases/course/GetMyCourseProgressUseCase.ts
import { CourseRepository } from '../../../infrastructure/database/repositories/CourseRepository';

export interface CourseProgressSummary {
    courseId: string;
    totalLessons: number;
    completedLessons: number;
    completionPercentage: number;
}

/** Progress on every course the user is enrolled in, for the course list. */
export class GetMyCourseProgressUseCase {
    constructor(private courseRepository: CourseRepository) { }

    async execute(request: { userId: string }): Promise<CourseProgressSummary[]> {
        const rows = await this.courseRepository.findProgressSummaryForUser(request.userId);
        return rows.map((r) => ({
            ...r,
            completionPercentage: r.totalLessons > 0
                ? Math.round((r.completedLessons / r.totalLessons) * 100)
                : 0,
        }));
    }
}
