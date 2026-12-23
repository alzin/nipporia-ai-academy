import { Certificate } from '../../../domain/entities/Certificate';
import { ICertificateRepository } from '../../../domain/repositories/ICertificateRepository';

export type CertificateView = Omit<Certificate, 'userId'>;

export const toCertificateView = (certificate: Certificate): CertificateView => ({
  id: certificate.id,
  courseId: certificate.courseId,
  recipientName: certificate.recipientName,
  courseTitle: certificate.courseTitle,
  lessonCount: certificate.lessonCount,
  issuedAt: certificate.issuedAt,
});

export class GetCertificatesUseCase {
  constructor(private certificateRepository: ICertificateRepository) {}

  async forUser(userId: string): Promise<CertificateView[]> {
    const certificates = await this.certificateRepository.findByUser(userId);
    return certificates.map(toCertificateView);
  }

  async byId(id: string): Promise<CertificateView | null> {
    const certificate = await this.certificateRepository.findById(id.trim().toUpperCase());
    return certificate ? toCertificateView(certificate) : null;
  }
}
