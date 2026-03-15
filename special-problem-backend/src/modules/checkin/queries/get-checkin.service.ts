import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Injectable, NotFoundException } from '@nestjs/common';
import { MoreThan } from 'typeorm';
import { FindOneCheckinQuery } from './get-checkin.query';
import { AttendanceRepository } from 'src/modules/course/repositories/attendance.repository';
import { CourseRepository } from 'src/modules/course/repositories/course.repository';

@QueryHandler(FindOneCheckinQuery)
@Injectable()
export class FindOneCheckinService
  implements IQueryHandler<FindOneCheckinQuery>
{
  constructor(
    private readonly attendanceRepo: AttendanceRepository,
    private readonly courseRepo: CourseRepository,
  ) {}

  async execute(query: FindOneCheckinQuery) {
    const { sessionId } = query;

    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const session = await this.attendanceRepo.findOne({
      sessionId,
      recordType: 'SESSION_GENERATION',
      generatedAt: MoreThan(oneHourAgo),
    });

    if (!session) {
      throw new NotFoundException('Session ไม่ถูกต้องหรือหมดอายุแล้ว');
    }

    const courseWithStudents = await this.courseRepo.findOne(
      { id: session.courseId },
      { students: true },
    );

    if (!courseWithStudents) {
      throw new NotFoundException('ไม่พบข้อมูลรายวิชาที่ผูกกับ Session นี้');
    }

    return {
      courseInfo: courseWithStudents,
      students: courseWithStudents.students,
    };
  }
}
