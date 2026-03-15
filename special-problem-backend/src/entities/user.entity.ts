import { Column, Entity, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import { UserRoleEnum } from 'src/libs/enums/user-role.enum';
import { CourseEntity } from './course.entity';
import { UserTokenEntity } from './user-token.entity';
import { PasswordEnum } from 'src/libs/enums/password.enum';

export const tableName = 'user';
@Entity({ name: tableName })
export class UserEntity extends BaseEntity {
  @Column({
    type: 'varchar',
    length: 255,
    nullable: false,
  })
  firstName: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: false,
  })
  lastName: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: false,
  })
  fullName: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: false,
  })
  email: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  password: string;

  @Column({
    type: 'enum',
    enum: UserRoleEnum,
    default: UserRoleEnum.TEACHER,
    nullable: false,
  })
  role: UserRoleEnum;

  @Column({
    type: 'boolean',
    default: false,
  })
  isAdmin: boolean;

  @Column({
    type: 'enum',
    enum: PasswordEnum,
    default: PasswordEnum.WAIT_PASSWORD,
    nullable: false,
  })
  activeStatus: PasswordEnum;

  @OneToMany(() => CourseEntity, (entity) => entity.user)
  course: CourseEntity[];

  @OneToMany(() => UserTokenEntity, (entity) => entity.user)
  userToken: UserTokenEntity[];
}
