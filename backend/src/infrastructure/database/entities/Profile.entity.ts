import { Entity, PrimaryColumn, Column, CreateDateColumn, UpdateDateColumn, OneToOne, JoinColumn } from 'typeorm';
import { UserEntity } from './User.entity';

@Entity('profiles')
export class ProfileEntity {
  @PrimaryColumn()
  id!: string;

  @Column()
  userId!: string;

  @OneToOne(() => UserEntity, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  })
  @JoinColumn({ name: 'userId' })
  user!: UserEntity;

  @Column()
  name!: string;

  @Column({ nullable: true })
  bio!: string;

  // Profile photo (S3 URL under community/<userId>/). null = show the initial instead.
  @Column({ type: "varchar", nullable: true })
  avatarUrl!: string | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
