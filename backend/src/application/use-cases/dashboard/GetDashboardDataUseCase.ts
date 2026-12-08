// backend/src/application/use-cases/dashboard/GetDashboardDataUseCase.ts
import { IUserRepository } from '../../../domain/repositories/IUserRepository';
import { IProfileRepository } from '../../../domain/repositories/IProfileRepository';
import { IProgressRepository } from '../../../domain/repositories/IProgressRepository';
import { ILessonRepository } from '../../../domain/repositories/ILessonRepository';
import { IPostRepository } from '../../../domain/repositories/IPostRepository';
import { IRecentActivityRepository } from '../../../domain/repositories/IRecentActivityRepository';
import { RecentActivity } from '../../../domain/entities/RecentActivity';
import { CourseRepository } from '../../../infrastructure/database/repositories/CourseRepository';

export interface DashboardDataDTO {
    userId?: string;
    userRole?: string;
}

export interface DashboardCourse {
    id: string;
    title: string;
    description: string;
    icon: string;
    coverImageUrl: string | null;
    isActive: boolean;
    freeLessonCount: number;
    order: number;
    lessonCount: number;
    /** Lessons anyone can watch (isFree or within freeLessonCount). */
    freeLessonTotal: number;
}

export interface CourseProgress {
    courseId: string;
    courseTitle: string;
    totalLessons: number;
    completedLessons: number;
    progressPercentage: number;
}

export interface Achievement {
    id: string;
    title: string;
    earnedAt: Date;
}

export interface DashboardStats {
    totalLessonsCompleted: number;
    totalLessonsAvailable: number;
    communityPostsCount: number;
}

export interface DashboardData {
    /** null for guests */
    user: {
        id: string;
        email: string;
        role: string;
        name?: string;
    } | null;
    courses: DashboardCourse[];
    stats: DashboardStats;
    courseProgress: CourseProgress[];
    recentActivity: RecentActivity[];
    achievements: Achievement[];
}

export class GetDashboardDataUseCase {
    constructor(
        private userRepository: IUserRepository,
        private profileRepository: IProfileRepository,
        private progressRepository: IProgressRepository,
        private courseRepository: CourseRepository,
        private lessonRepository: ILessonRepository,
        private postRepository: IPostRepository,
        private activityRepository: IRecentActivityRepository,
    ) { }

    async execute(dto: DashboardDataDTO): Promise<DashboardData> {
        const onlyActive = dto.userRole === 'ADMIN' ? undefined : true;
        const userId = dto.userId;

        // Everything at once. This used to run about 14 queries one after another (two per
        // course, then every post the user wrote with its likes and comments, ...), and with the
        // database a network hop away the Home page waited well over a second for them.
        const [courseRows, user, profile, completedByCourse, communityPostsCount, recentActivity] = await Promise.all([
            this.courseRepository.findAllWithLessonCounts(onlyActive),
            userId ? this.userRepository.findById(userId) : Promise.resolve(null),
            userId ? this.profileRepository.findByUserId(userId) : Promise.resolve(null),
            userId ? this.progressRepository.getCompletedLessonCountsByCourse(userId) : Promise.resolve(new Map<string, number>()),
            userId ? this.postRepository.countByUserId(userId) : Promise.resolve(0),
            userId ? this.activityRepository.findByUserId(userId, 10) : Promise.resolve([] as RecentActivity[]),
        ]);

        const courses: DashboardCourse[] = courseRows.map(c => ({
            id: c.id,
            title: c.title,
            description: c.description,
            icon: c.icon,
            coverImageUrl: c.coverImageUrl ?? null,
            isActive: c.isActive,
            freeLessonCount: c.freeLessonCount,
            order: c.order,
            lessonCount: c.lessonCount,
            freeLessonTotal: c.freeLessonTotal,
        }));

        const totalLessonsAvailable = courses.reduce((sum, c) => sum + c.lessonCount, 0);

        // Guest: course list + empty progress
        if (!userId || !user) {
            return {
                user: null,
                courses,
                stats: {
                    totalLessonsCompleted: 0,
                    totalLessonsAvailable,
                    communityPostsCount: 0,
                },
                courseProgress: [],
                recentActivity: [],
                achievements: [],
            };
        }

        // Progress for every visible course
        let totalLessonsCompleted = 0;
        const courseProgress: CourseProgress[] = courses.map((course) => {
            const completedLessons = completedByCourse.get(course.id) || 0;
            totalLessonsCompleted += completedLessons;
            return {
                courseId: course.id,
                courseTitle: course.title,
                totalLessons: course.lessonCount,
                completedLessons,
                progressPercentage: course.lessonCount > 0
                    ? Math.round((completedLessons / course.lessonCount) * 100)
                    : 0,
            };
        });

        return {
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                name: profile?.name,
            },
            courses,
            stats: {
                totalLessonsCompleted,
                totalLessonsAvailable,
                communityPostsCount,
            },
            courseProgress,
            recentActivity,
            achievements: this.calculateAchievements(totalLessonsCompleted, communityPostsCount),
        };
    }

    private calculateAchievements(lessonsCompleted: number, postsCount: number): Achievement[] {
        const achievements: Achievement[] = [];

        if (lessonsCompleted >= 1) {
            achievements.push({ id: 'first-lesson', title: 'はじめてのレッスン', earnedAt: new Date() });
        }

        if (lessonsCompleted >= 10) {
            achievements.push({ id: 'lessons-10', title: 'レッスン10本', earnedAt: new Date() });
        }

        if (postsCount >= 3) {
            achievements.push({ id: 'community-active', title: 'コミュニティで活動中', earnedAt: new Date() });
        }

        return achievements;
    }
}
