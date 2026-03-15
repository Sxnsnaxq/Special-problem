import { Column, Entity, ManyToMany, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import { AttendanceEntity } from './attendence.entity';
import { CourseEntity } from './course.entity';

export const tableName = 'student';

@Entity({ name: tableName })
export class StudentEntity extends BaseEntity {
  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
    unique: true,
  })
  studentCode: string;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  firstName: string;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  lastName: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  email: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  password: string;

  @ManyToMany(() => CourseEntity, (course) => course.students)
  courses: CourseEntity[];

  @OneToMany(() => AttendanceEntity, (attendance) => attendance.student)
  attendance: AttendanceEntity[];
}
