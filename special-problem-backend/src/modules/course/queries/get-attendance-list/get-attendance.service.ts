import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { AttendanceRepository } from '../../repositories/attendance.repository';
import { Between } from 'typeorm';
import { AttendanceStatusEnum } from 'src/libs/enums/attendence.enum';
import { GetAttendanceQuery } from './get-attendance.query';

@QueryHandler(GetAttendanceQuery)
@Injectable()
export class GetAttendanceService implements IQueryHandler<GetAttendanceQuery> {
  constructor(private readonly attendanceRepo: AttendanceRepository) {}

  async execute(query: GetAttendanceQuery) {
    const { courseId, date } = query;

    const searchDateStart = new Date(date);
    searchDateStart.setHours(0, 0, 0, 0);
    const searchDateEnd = new Date(date);
    searchDateEnd.setHours(23, 59, 59, 999);

    if (isNaN(searchDateStart.getTime()) || isNaN(searchDateEnd.getTime())) {
      throw new InternalServerErrorException('Invalid date format');
    }

    try {
      const attendanceRecords = await this.attendanceRepo.find({
        where: {
          courseId,
          recordType: 'STUDENT_ATTENDANCE',
          scannedAt: Between(searchDateStart, searchDateEnd),
        },
        relations: ['student'],
        order: { scannedAt: 'ASC' },
      });

      const resultList = attendanceRecords.map((att) => ({
        id: att.student?.id || att.studentId,
        first_name: att.student?.firstName || 'ไม่ระบุ',
        last_name: att.student?.lastName || '',
        studentCode: att.student?.studentCode || '',
        status: att.classStatus || AttendanceStatusEnum.PRESENT,
        checkinTime: att.scannedAt,
      }));

      return resultList;
    } catch (error) {
      console.error('Error fetching attendance:', error);
      throw new InternalServerErrorException('Failed to fetch attendance list');
    }
  }
}
