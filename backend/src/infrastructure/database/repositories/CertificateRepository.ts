import { Repository } from 'typeorm';
import { AppDataSource } from '../config/database.config';
import { CertificateEntity } from '../entities/Certificate.entity';
import { Certificate } from '../../../domain/entities/Certificate';
import { ICertificateRepository } from '../../../domain/repositories/ICertificateRepository';

export class CertificateRepository implements ICertificateRepository {
  private repository: Repository<CertificateEntity>;

  constructor() {
    this.repository = AppDataSource.getRepository(CertificateEntity);
  }

  async createIfAbsent(certificate: Certificate): Promise<Certificate> {
    await this.repository
      .createQueryBuilder()
      .insert()
      .values({ ...certificate })
      .orIgnore()
      .execute();
    const saved = await this.findByUserAndCourse(certificate.userId, certificate.courseId);
    if (!saved) {
      throw new Error('Certificate could not be saved');
    }
    return saved;
  }

  async findById(id: string): Promise<Certificate | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findByUser(userId: string): Promise<Certificate[]> {
    const entities = await this.repository.find({ where: { userId }, order: { issuedAt: 'DESC' } });
    return entities.map((e) => this.toDomain(e));
  }

  async findByUserAndCourse(userId: string, courseId: string): Promise<Certificate | null> {
    const entity = await this.repository.findOne({ where: { userId, courseId } });
    return entity ? this.toDomain(entity) : null;
  }

  private toDomain(entity: CertificateEntity): Certificate {
    return new Certificate(
      entity.id,
      entity.userId,
      entity.courseId,
      entity.recipientName,
      entity.courseTitle,
      entity.lessonCount,
      entity.issuedAt
    );
  }
}
