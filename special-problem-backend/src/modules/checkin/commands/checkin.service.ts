import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { MoreThan } from 'typeorm';
import { CreateCheckinCommand } from './checkin.command';
import { AttendanceRepository } from 'src/modules/course/repositories/attendance.repository';
import { StudentRepository } from '../repositories/student.repository';
import { AttendanceStatusEnum } from 'src/libs/enums/attendence.enum';

@CommandHandler(CreateCheckinCommand)
@Injectable()
export class CreateCheckinService
  implements ICommandHandler<CreateCheckinCommand>
{
  constructor(
    private readonly attendanceRepo: AttendanceRepository,
    private readonly studentRepo: StudentRepository,
  ) {}

  async execute(command: CreateCheckinCommand) {
    const { sessionId, studentId } = command;

    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);
    const session = await this.attendanceRepo.findOne({
      sessionId,
      recordType: 'SESSION_GENERATION',
      generatedAt: MoreThan(tenMinutesAgo),
    });

    if (!session) {
      throw new NotFoundException('Session ไม่ถูกต้องหรือหมดอายุแล้ว');
    }

    const student = await this.studentRepo.findOne({ id: studentId });
    if (!student) {
      throw new NotFoundException(`ไม่พบนักเรียน ID: ${studentId}`);
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingCheckin = await this.attendanceRepo.findOne({
      studentId,
      courseId: session.courseId,
      scannedAt: MoreThan(today),
      recordType: 'STUDENT_ATTENDANCE',
    });

    if (existingCheckin) {
      throw new BadRequestException('คุณได้เช็คชื่อสำหรับคาบเรียนนี้ไปแล้ว');
    }

    const now = new Date();

    let status = AttendanceStatusEnum.PRESENT;
    const diffMs = now.getTime() - new Date(session.generatedAt).getTime();
    const diffMinutes = diffMs / (1000 * 60);
    if (diffMinutes > 5) status = AttendanceStatusEnum.LATE;

    const attendanceRecord = this.attendanceRepo.create({
      courseId: session.courseId,
      studentId,
      student,
      classStatus: status,
      scannedAt: now,
      sessionId,
      recordType: 'STUDENT_ATTENDANCE',
    });

    return this.attendanceRepo.save(attendanceRecord);
  }
}
