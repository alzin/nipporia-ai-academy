export interface CourseOverview {
  level: string;
  outcomes: string[];
  about: string[];
  topics: string[];
  audience: string[];
  requirements: string[];
  hasCaptions: boolean;
  contentUpdatedOn: string;
}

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
  totalDurationSeconds?: number;
  overview?: CourseOverview | null;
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
  onResume: () => void;
  isEnrolled: boolean;
  progress?: number;
  lessonCount?: number;
  completedCount?: number;
}
