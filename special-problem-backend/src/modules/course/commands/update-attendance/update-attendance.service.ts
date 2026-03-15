import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Injectable } from '@nestjs/common';
import { UpdateAttendanceCommand } from './update-attendance.command';
import { AttendanceRepository } from '../../repositories/attendance.repository';
import { MoreThan } from 'typeorm';

@CommandHandler(UpdateAttendanceCommand)
@Injectable()
export class UpdateAttendanceService
  implements ICommandHandler<UpdateAttendanceCommand>
{
  constructor(private readonly attendanceRepo: AttendanceRepository) {}

  async execute(command: UpdateAttendanceCommand) {
    const { courseId, studentId, date, status } = command.props;

    const searchDate = new Date(date);
    searchDate.setHours(0, 0, 0, 0);

    const existingRecord = await this.attendanceRepo.findOne({
      courseId,
      studentId,
      scannedAt: MoreThan(searchDate),
      recordType: 'STUDENT_ATTENDANCE',
    });

    if (existingRecord) {
      await this.attendanceRepo.update(
        { id: existingRecord.id },
        { classStatus: status },
      );
    } else {
      await this.attendanceRepo.save({
        courseId,
        studentId,
        classStatus: status,
        scannedAt: new Date(),
        recordType: 'STUDENT_ATTENDANCE',
      });
    }

    return { message: 'Update successful' };
  }
}
