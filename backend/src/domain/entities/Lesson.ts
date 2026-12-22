export enum LessonType {
  VIDEO = 'VIDEO',
  PDF = 'PDF',
  QUIZ = 'QUIZ',
  SLIDES = 'SLIDES'
}

export interface ILesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  lessonType: LessonType;
  contentUrl?: string;
  contentData?: any;
  audioFiles: string[];
  resources: string[];
  requiresReflection: boolean;
  isFree: boolean;
  passingScore?: number;
  thumbnailUrl?: string | null;
  durationSeconds?: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export class Lesson implements ILesson {
  constructor(
    public id: string,
    public courseId: string,
    public title: string,
    public description: string,
    public order: number,
    public lessonType: LessonType,
    public contentUrl: string | undefined,
    public contentData: any | undefined,
    public audioFiles: string[],
    public resources: string[],
    public requiresReflection: boolean,
    public isFree: boolean,
    public passingScore: number | undefined,
    public createdAt: Date,
    public updatedAt: Date,
    public thumbnailUrl: string | null = null,
    public durationSeconds: number | null = null
  ) {}

  isFirstLesson(): boolean {
    return this.order === 1;
  }
}
