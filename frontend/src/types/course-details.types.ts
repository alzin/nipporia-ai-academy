import { CourseOverview } from "./course.types";

export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string;
  coverImageUrl?: string | null;
  isActive: boolean;
  freeLessonCount?: number;
  overview?: CourseOverview | null;
}

export type LessonType = "VIDEO" | "PDF" | "QUIZ" | "SLIDES";

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  lessonType: LessonType;
  contentUrl?: string;
  hasProtectedVideo?: boolean;
  contentData?: any;
  requiresReflection?: boolean;
  passingScore?: number;
  isCompleted?: boolean;
  completedAt?: string;
  isFree?: boolean;
  isLocked?: boolean;
  thumbnailUrl?: string | null;
  durationSeconds?: number | null;
}

export interface Enrollment {
  id: string;
  courseId: string;
  enrolledAt: string;
  course?: Course;
}

export interface CourseProgress {
  courseId: string;
  completedLessons: number;
  totalLessons: number;
  completionPercentage: number;
}
