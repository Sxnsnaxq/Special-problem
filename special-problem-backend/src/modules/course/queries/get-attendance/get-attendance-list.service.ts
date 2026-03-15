import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { GetAttendanceListQuery } from './get-attendance-list.query';
import { AttendanceRepository } from '../../repositories/attendance.repository';
import { AttendanceStatusEnum } from 'src/libs/enums/attendence.enum';

@QueryHandler(GetAttendanceListQuery)
@Injectable()
export class GetAttendanceListService
  implements IQueryHandler<GetAttendanceListQuery>
{
  constructor(private readonly attendanceRepo: AttendanceRepository) {}

  async execute(query: GetAttendanceListQuery) {
    const { courseId } = query;
    if (!courseId) {
      throw new InternalServerErrorException('courseId is required');
    }

    try {
      const attendanceRecords = await this.attendanceRepo.find({
        where: { courseId, recordType: 'STUDENT_ATTENDANCE' },
        relations: ['student'],
        order: { scannedAt: 'ASC' },
      });

      const studentMap: Record<number, any> = {};

      for (const att of attendanceRecords) {
        const sid = att.student?.id || att.studentId;
        if (!sid) continue;

        const first_name = att.student?.firstName || 'ไม่ระบุ';
        const last_name = att.student?.lastName || '';
        const status = att.classStatus || AttendanceStatusEnum.PRESENT;
        const date = att.scannedAt?.toISOString().split('T')[0];

        if (!studentMap[sid]) {
          studentMap[sid] = {
            id: sid,
            first_name,
            last_name,
            attendance: {},
          };
        }

        studentMap[sid].attendance[date] = status;
      }

      return Object.values(studentMap);
    } catch (error) {
      console.error('Error fetching attendance:', error);
      throw new InternalServerErrorException('Failed to fetch attendance list');
    }
  }
}
