import { Column, DeleteDateColumn, PrimaryGeneratedColumn } from 'typeorm';
import { UserRoleEnum } from 'src/libs/enums/user-role.enum';
import { StatusEnum } from 'src/libs/enums/status.enum';

export interface AuditBase {
  id: number;
  fullName: string;
  email: string;
  role: UserRoleEnum;
}

export class BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: string;

  @Column({
    type: 'timestamp',
    onUpdate: 'CURRENT_TIMESTAMP',
    default: () => 'CURRENT_TIMESTAMP',
  })
  updatedAt: string;

  @DeleteDateColumn()
  deletedAt: Date;

  @Column({
    type: 'json',
    default: {
      id: null,
      fullName: null,
      email: null,
      role: null,
    },
  })
  createdBy?: AuditBase;

  @Column({
    type: 'json',
    default: {
      id: null,
      fullName: null,
      email: null,
      role: null,
    },
  })
  updatedBy?: AuditBase;

  @Column({
    type: 'json',
    default: {
      id: null,
      fullName: null,
      email: null,
      role: null,
    },
  })
  deletedBy?: AuditBase;

  @Column({
    type: 'enum',
    enum: StatusEnum,
    default: StatusEnum.ACTIVE,
  })
  status?: StatusEnum;

  @Column({
    type: 'varchar',
    length: 30,
    nullable: true,
  })
  idNo?: string;
}
