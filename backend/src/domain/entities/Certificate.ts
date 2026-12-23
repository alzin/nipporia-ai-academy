export interface ICertificate {
  id: string;
  userId: string;
  courseId: string;
  recipientName: string;
  courseTitle: string;
  lessonCount: number;
  issuedAt: Date;
}

export class Certificate implements ICertificate {
  constructor(
    public id: string,
    public userId: string,
    public courseId: string,
    public recipientName: string,
    public courseTitle: string,
    public lessonCount: number,
    public issuedAt: Date
  ) {}
}
