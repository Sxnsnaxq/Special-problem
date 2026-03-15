import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from './base.entity';
import { CourseEntity } from './course.entity';
import { AttendanceStatusEnum } from 'src/libs/enums/attendence.enum';
import { StudentEntity } from './student.entity';

export const tableName = 'attendance';
@Entity({ name: tableName })
export class AttendanceEntity extends BaseEntity {
  @ManyToOne(() => CourseEntity, (course) => course.attendance, {
    nullable: false,
  })
  @JoinColumn({ name: 'course_id' })
  course: CourseEntity;

  @Column({ name: 'course_id' })
  courseId: number;

  @ManyToOne(() => StudentEntity, (student) => student.attendance, {
    nullable: true,
  })
  @JoinColumn({ name: 'student_id' })
  student?: StudentEntity;

  @Column({ name: 'student_id', nullable: true })
  studentId: number | null;

  @Column({
    type: 'enum',
    enum: AttendanceStatusEnum,
    default: AttendanceStatusEnum.PRESENT,
    nullable: true,
  })
  classStatus: AttendanceStatusEnum;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  scannedAt: Date;

  @Column({ type: 'varchar', nullable: true })
  sessionId?: string;

  @Column({ type: 'timestamp', nullable: true })
  generatedAt: Date;

  @Column({ type: 'int', nullable: true })
  generatedBy: number;

  @Column({ type: 'varchar', nullable: true, default: 'STUDENT_ATTENDANCE' })
  recordType: string;

  @Column({ type: 'timestamp', nullable: true })
  expiredAt?: Date;
}
