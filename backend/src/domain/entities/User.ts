export enum UserRole {
  ADMIN = 'ADMIN',
  INSTRUCTOR = 'INSTRUCTOR',
  STUDENT = 'STUDENT'
}

export interface IUser {
  id: string;
  email: string;
  password: string;
  role: UserRole;
  isActive: boolean;
  isverify: boolean;
  verificationCode: string | null;
  exprirat: Date | null;
  hasSeedTourVideo: boolean;
  marketingEmails: boolean;
  trialStartDate: Date | null;
  trialEndDate: Date | null;
  trialConvertedToPaid: boolean;
  hasEverPaid: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class User implements IUser {
  constructor(
    public id: string,
    public email: string,
    public password: string,
    public role: UserRole,
    public isActive: boolean,
    public isverify: boolean,
    public verificationCode: string | null,
    public exprirat: Date | null,
    public hasSeedTourVideo: boolean,
    public marketingEmails: boolean,
    public trialStartDate: Date | null,
    public trialEndDate: Date | null,
    public trialConvertedToPaid: boolean,
    public hasEverPaid: boolean,
    public createdAt: Date,
    public updatedAt: Date
  ) { }

  isAdmin(): boolean {
    return this.role === UserRole.ADMIN;
  }

  isInstructor(): boolean {
    return this.role === UserRole.INSTRUCTOR;
  }

  isStudent(): boolean {
    return this.role === UserRole.STUDENT;
  }
}