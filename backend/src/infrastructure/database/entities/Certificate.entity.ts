import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn, Unique } from 'typeorm';
import { UserEntity } from './User.entity';

@Entity('certificates')
@Unique('UQ_certificates_user_course', ['userId', 'courseId'])
export class CertificateEntity {
  @PrimaryColumn()
  id!: string;

  @Column()
  userId!: string;

  @ManyToOne(() => UserEntity, { onDelete: 'CASCADE', onUpdate: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user!: UserEntity;

  @Column()
  courseId!: string;

  @Column()
  recipientName!: string;

  @Column()
  courseTitle!: string;

  @Column({ type: 'integer' })
  lessonCount!: number;

  @Column({ type: 'timestamptz' })
  issuedAt!: Date;
}
