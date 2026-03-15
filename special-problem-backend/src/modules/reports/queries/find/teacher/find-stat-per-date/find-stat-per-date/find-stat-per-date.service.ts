import { Injectable } from '@nestjs/common';
import { AttendanceRepository } from 'src/modules/course/repositories/attendance.repository';
import { AttendanceStatusEnum } from 'src/libs/enums/attendence.enum';
import { Between } from 'typeorm';

@Injectable()
export class FindStatPerDateTeacherService {
  constructor(private readonly attendanceRepo: AttendanceRepository) {}

  async execute(courseId: number, date: string) {
    if (!date) {
      return { total: 0, PRESENT: 0, LATE: 0 };
    }

    const startOfDay = new Date(`${date}T00:00:00.000Z`);
    const endOfDay = new Date(`${date}T23:59:59.999Z`);

    const attendances = await this.attendanceRepo.find({
      where: {
        courseId,
        recordType: 'STUDENT_ATTENDANCE',
        scannedAt: Between(startOfDay, endOfDay),
      },
      relations: ['student'],
    });

    const total = attendances.length;
    const presentCount = attendances.filter(
      (a) => a.classStatus === AttendanceStatusEnum.PRESENT,
    ).length;
    const lateCount = attendances.filter(
      (a) => a.classStatus === AttendanceStatusEnum.LATE,
    ).length;

    return {
      total,
      PRESENT: presentCount,
      LATE: lateCount,
    };
  }
}
