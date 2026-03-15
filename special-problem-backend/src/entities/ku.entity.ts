import { Column, Entity, PrimaryColumn } from 'typeorm';
import { BaseEntity } from './base.entity';

export const kuTableName = 'ku_students';

@Entity({ name: kuTableName })
export class KuStudentEntity extends BaseEntity {
  @PrimaryColumn({ type: 'varchar' })
  studentCode: string;

  @Column({ type: 'varchar' })
  passwordHash: string;

  @Column({ type: 'varchar' })
  firstName: string;

  @Column({ type: 'varchar' })
  lastName: string;

  @Column({ type: 'varchar', nullable: true })
  email?: string;

  @Column({ type: 'varchar', nullable: true })
  faculty?: string;

  @Column({ type: 'varchar', nullable: true })
  department?: string;
}
