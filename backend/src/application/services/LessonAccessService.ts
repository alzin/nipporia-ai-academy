import { Lesson } from '../../domain/entities/Lesson';
import { Course } from '../../domain/entities/Course';
import { Progress } from '../../domain/entities/Progress';
import { CheckUserSubscriptionUseCase } from '../use-cases/subscription/CheckUserSubscriptionUseCase';
import { isBucketVideoUrl } from '../../infrastructure/services/LessonMediaService';

export interface Viewer {
    userId?: string;
    role?: string;
}

export interface LockedLessonView {
    id: string;
    courseId: string;
    title: string;
    description: string;
    order: number;
    lessonType: string;
    isFree: boolean;
    isLocked: true;
    thumbnailUrl?: string | null;
    durationSeconds?: number | null;
    isCompleted: boolean;
    completedAt?: Date;
}

export interface UnlockedLessonView {
    id: string;
    courseId: string;
    title: string;
    description: string;
    order: number;
    lessonType: string;
    isFree: boolean;
    isLocked: false;
    contentUrl?: string;
    hasProtectedVideo?: boolean;
    contentData?: any;
    audioFiles: string[];
    resources: string[];
    requiresReflection: boolean;
    passingScore?: number;
    thumbnailUrl?: string | null;
    durationSeconds?: number | null;
    isCompleted: boolean;
    completedAt?: Date;
}

export type LessonView = LockedLessonView | UnlockedLessonView;

export function isLessonFree(lesson: Lesson, course: Course | null): boolean {
    if (lesson.isFree) return true;
    const freeLessonCount = course?.freeLessonCount ?? 0;
    return lesson.order <= freeLessonCount;
}

export function isLessonLocked(lesson: Lesson, course: Course | null, hasFullAccess: boolean): boolean {
    if (hasFullAccess) return false;
    return !isLessonFree(lesson, course);
}

export function toLessonView(
    lesson: Lesson,
    course: Course | null,
    hasFullAccess: boolean,
    progress?: Progress | null,
    viewerRole?: string
): LessonView {
    const isFree = isLessonFree(lesson, course);
    const locked = !hasFullAccess && !isFree;
    const isCompleted = progress?.isCompleted || false;
    const completedAt = progress?.completedAt;
    const protectedVideo = lesson.lessonType === 'VIDEO' && isBucketVideoUrl(lesson.contentUrl);

    if (locked) {
        return {
            id: lesson.id,
            courseId: lesson.courseId,
            title: lesson.title,
            description: lesson.description,
            order: lesson.order,
            lessonType: lesson.lessonType,
            isFree,
            isLocked: true,
            isCompleted,
            completedAt,
            thumbnailUrl: lesson.thumbnailUrl,
            durationSeconds: lesson.durationSeconds,
        };
    }

    return {
        id: lesson.id,
        courseId: lesson.courseId,
        title: lesson.title,
        description: lesson.description,
        order: lesson.order,
        lessonType: lesson.lessonType,
        isFree,
        isLocked: false,
        contentUrl: protectedVideo && viewerRole !== 'ADMIN' ? undefined : lesson.contentUrl,
        hasProtectedVideo: protectedVideo || undefined,
        contentData: lesson.contentData,
        audioFiles: lesson.audioFiles,
        resources: lesson.resources,
        requiresReflection: lesson.requiresReflection,
        passingScore: lesson.passingScore,
        isCompleted,
        completedAt,
        thumbnailUrl: lesson.thumbnailUrl,
        durationSeconds: lesson.durationSeconds,
    };
}

export class LessonAccessService {
    constructor(private checkUserSubscriptionUseCase: CheckUserSubscriptionUseCase) { }

    async hasFullAccess(viewer: Viewer): Promise<boolean> {
        if (!viewer.userId) return false;
        if (viewer.role === 'ADMIN') return true;
        return this.checkUserSubscriptionUseCase.hasActiveAccess(viewer.userId);
    }
}
