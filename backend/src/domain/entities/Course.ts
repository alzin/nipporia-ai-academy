export interface ICourse {
  id: string;
  title: string;
  description: string;
  icon: string;
  isActive: boolean;
  freeLessonCount: number;
  order: number;
  coverImageUrl?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export class Course implements ICourse {
  constructor(
    public id: string,
    public title: string,
    public description: string,
    public icon: string,
    public isActive: boolean,
    public freeLessonCount: number,
    public order: number,
    public createdAt: Date,
    public updatedAt: Date,
    public coverImageUrl: string | null = null
  ) { }
}
