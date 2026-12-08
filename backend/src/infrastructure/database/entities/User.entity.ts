import { Entity, PrimaryColumn, Column, CreateDateColumn, UpdateDateColumn, OneToOne } from 'typeorm';
import { UserRole } from '../../../domain/entities/User';

@Entity('users')
export class UserEntity {
  @PrimaryColumn()
  id!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.STUDENT,
  })
  role!: UserRole;

  @Column({ default: true })
  isActive!: boolean;

  @Column({ default: false })
  isverify!: boolean;

  @Column({ type: 'varchar', nullable: true, default: null })
  verificationCode!: string | null;

  @Column({ type: 'timestamp', nullable: true })
  exprirat!: Date | null;

  @Column({ default: false })
  hasSeedTourVideo!: boolean;

  @Column({ default: false })
  marketingEmails!: boolean;

  @Column({ type: 'timestamp', nullable: true, default: null })
  trialStartDate!: Date | null;

  @Column({ type: 'timestamp', nullable: true, default: null })
  trialEndDate!: Date | null;

  @Column({ default: false })
  trialConvertedToPaid!: boolean;

  @Column({ default: false })
  hasEverPaid!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}