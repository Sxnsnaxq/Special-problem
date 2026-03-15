import {
  Column,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { BaseEntity } from './base.entity';
import { UserEntity } from './user.entity';
import { AttendanceEntity } from './attendence.entity';
import { StudentEntity } from './student.entity';

export const tableName = 'course';

@Entity({ name: tableName })
export class CourseEntity extends BaseEntity {
  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
    unique: true,
  })
  courseCode: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: false,
  })
  name: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  section: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  year: string;

  @ManyToMany(() => StudentEntity, (student) => student.courses)
  @JoinTable({
    name: 'course_student',
    joinColumn: { name: 'course_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'student_id', referencedColumnName: 'id' },
  })
  students: StudentEntity[];

  @ManyToOne(() => UserEntity, (user) => user.course, { nullable: true })
  @JoinColumn({ name: 'userId' })
  user: UserEntity;

  @OneToMany(() => AttendanceEntity, (attendance) => attendance.course, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  attendance: AttendanceEntity[];
}
