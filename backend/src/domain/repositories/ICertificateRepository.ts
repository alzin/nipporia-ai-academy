import { Certificate } from '../entities/Certificate';

export interface ICertificateRepository {
  createIfAbsent(certificate: Certificate): Promise<Certificate>;
  findById(id: string): Promise<Certificate | null>;
  findByUser(userId: string): Promise<Certificate[]>;
  findByUserAndCourse(userId: string, courseId: string): Promise<Certificate | null>;
}
