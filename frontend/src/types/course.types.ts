export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string;
  coverImageUrl?: string | null;
  isActive: boolean;
  freeLessonCount?: number;
  lessonCount?: number;
  freeLessonTotal?: number;
}

export interface CourseProgress {
  courseId: string;
  completedLessons: number;
  totalLessons: number;
  completionPercentage: number;
}

export interface CourseCardProps {
  course: Course;
  onClick: () => void;
  isEnrolled: boolean;
  progress?: number;
  lessonCount?: number;
  completedCount?: number;
}
