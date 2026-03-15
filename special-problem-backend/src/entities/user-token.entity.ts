import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { UserEntity } from './user.entity';
import { BaseEntity } from './base.entity';

export const tableName = 'user_token';

@Entity({ name: tableName })
export class UserTokenEntity extends BaseEntity {
  @Column({ unique: true })
  token: string;

  @Column({
    type: 'boolean',
    default: false,
  })
  isUsed: boolean;

  @Column({
    type: 'date',
    nullable: false,
  })
  expireDate: Date;

  @ManyToOne(() => UserEntity, (entity) => entity.userToken)
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;
}
