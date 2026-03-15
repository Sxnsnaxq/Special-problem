import { Injectable, NotFoundException } from '@nestjs/common';
import * as uuid from 'uuid';
import { CourseRepository } from '../repositories/course.repository';
import { CourseEntity } from 'src/entities/course.entity';
import { AttendanceEntity } from 'src/entities/attendence.entity';
import { AttendanceStatusEnum } from 'src/libs/enums/attendence.enum';
import { AttendanceRepository } from '../repositories/attendance.repository';

@Injectable()
export class CourseService {
  constructor(
    private readonly courseRepository: CourseRepository,
    private readonly attendanceRepository: AttendanceRepository,
  ) {}

  public async findCourse(id: number): Promise<CourseEntity> {
    const course = await this.courseRepository.findById(id);
    if (!course) throw new NotFoundException(`ไม่พบรายวิชา ${id} ในระบบ`);
    return course;
  }

  public async updateCourse(
    id: number,
    update: Partial<Pick<CourseEntity, 'name' | 'section' | 'year'>>,
  ) {
    const { affected } = await this.courseRepository.update({ id }, update);
    if (!affected) throw new NotFoundException(`ไม่พบรายวิชา ${id} ในระบบ`);
    return this.courseRepository.findById(id);
  }

  public async createCheckinSession(
    courseId: number,
    userId: number,
  ): Promise<{ sessionId: string }> {
    const course = await this.courseRepository.findById(courseId);
    if (!course) {
      throw new NotFoundException(`ไม่พบรายวิชา ID: ${courseId}`);
    }

    const sessionId = uuid.v4();

    const sessionPayload: Partial<AttendanceEntity> = {
      courseId: courseId,
      sessionId: sessionId,
      generatedAt: new Date(),
      generatedBy: userId,
      recordType: 'SESSION_GENERATION',
      classStatus: AttendanceStatusEnum.PRESENT,
    };

    await this.attendanceRepository.save(sessionPayload);

    return { sessionId };
  }
}
