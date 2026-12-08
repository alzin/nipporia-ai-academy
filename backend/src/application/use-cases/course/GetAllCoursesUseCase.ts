import { CourseRepository } from '../../../infrastructure/database/repositories/CourseRepository';

export interface GetAllCoursesRequest {
    userRole?: string;
}

export class GetAllCoursesUseCase {
    constructor(private courseRepository: CourseRepository) { }

    async execute(request: GetAllCoursesRequest): Promise<any[]> {
        const getOnlyActive = request.userRole !== "ADMIN" ? true : undefined;
        return await this.courseRepository.findAllWithLessonCounts(getOnlyActive);
    }
}
