import { Injectable } from '@nestjs/common';
import { AttendanceRepository } from 'src/modules/course/repositories/attendance.repository';
import { AttendanceStatusEnum } from 'src/libs/enums/attendence.enum';
import { Between } from 'typeorm';
import { DataResponseBase } from 'src/libs/api/data.response.base';

@Injectable()
export class FindPersonalStatAdminService {
  constructor(private readonly attendanceRepo: AttendanceRepository) {}

  async execute(courseId: number, startDate?: string, endDate?: string) {
    const where: any = {
      courseId,
      recordType: 'STUDENT_ATTENDANCE',
    };

    if (startDate && endDate) {
      where.scannedAt = Between(
        new Date(`${startDate}T00:00:00.000Z`),
        new Date(`${endDate}T23:59:59.999Z`),
      );
    }

    const attendances = await this.attendanceRepo.find({
      where,
      relations: ['student'],
    });

    const statsMap: Record<
      string,
      {
        studentCode: string;
        firstName: string;
        lastName: string;
        present: number;
        late: number;
      }
    > = {};

    attendances.forEach((a) => {
      const s = a.student;
      if (!s || !s.id) return;

      if (!statsMap[s.studentCode]) {
        statsMap[s.studentCode] = {
          studentCode: s.studentCode,
          firstName: s.firstName,
          lastName: s.lastName,
          present: 0,
          late: 0,
        };
      }

      if (a.classStatus === AttendanceStatusEnum.PRESENT)
        statsMap[s.studentCode].present++;
      if (a.classStatus === AttendanceStatusEnum.LATE)
        statsMap[s.studentCode].late++;
    });

    const data = Object.values(statsMap).map((s) => ({
      studentCode: s.studentCode,
      firstName: s.firstName,
      lastName: s.lastName,
      present: s.present.toString(),
      late: s.late.toString(),
    }));

    return new DataResponseBase({ data });
  }
}
