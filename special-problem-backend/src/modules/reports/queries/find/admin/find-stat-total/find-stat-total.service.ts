import { Injectable } from '@nestjs/common';
import { AttendanceRepository } from 'src/modules/course/repositories/attendance.repository';
import { AttendanceStatusEnum } from 'src/libs/enums/attendence.enum';
import { Between } from 'typeorm';

@Injectable()
export class FindTotalService {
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
    } else if (startDate) {
      where.scannedAt = Between(
        new Date(`${startDate}T00:00:00.000Z`),
        new Date(`${startDate}T23:59:59.999Z`),
      );
    }

    const attendances = await this.attendanceRepo.find({ where });

    let total = 0;
    let present = 0;
    let late = 0;

    attendances.forEach((a) => {
      total++;
      if (a.classStatus === AttendanceStatusEnum.PRESENT) present++;
      if (a.classStatus === AttendanceStatusEnum.LATE) late++;
    });

    return {
      total,
      PRESENT: present,
      LATE: late,
    };
  }
}
