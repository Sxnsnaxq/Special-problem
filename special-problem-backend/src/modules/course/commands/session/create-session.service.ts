import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { CreateSessionCommand } from './create-session.command';
import { AttendanceEntity } from 'src/entities/attendence.entity';
import { CourseRepository } from '../../repositories/course.repository';
import { AttendanceRepository } from '../../repositories/attendance.repository';
import { AttendanceStatusEnum } from 'src/libs/enums/attendence.enum';
import * as QRCode from 'qrcode';

@CommandHandler(CreateSessionCommand)
@Injectable()
export class CreateSessionService
  implements ICommandHandler<CreateSessionCommand>
{
  constructor(
    private readonly courseRepository: CourseRepository,
    private readonly attendanceRepository: AttendanceRepository,
  ) {}

  async execute(
    command: CreateSessionCommand,
  ): Promise<{ sessionId: string; qrImage: string }> {
    const { courseId, user } = command;

    const course = await this.courseRepository.findById(courseId);
    if (!course) {
      throw new NotFoundException(`ไม่พบรายวิชา ID: ${courseId}`);
    }

    const sessionId = uuidv4();
    const expiredAt = new Date(Date.now() + 30 * 1000);

    const sessionPayload: Partial<AttendanceEntity> = {
      courseId,
      sessionId,
      generatedAt: new Date(),
      generatedBy: user.id,
      expiredAt,
      recordType: 'SESSION_GENERATION',
      classStatus: AttendanceStatusEnum.PRESENT,
    };

    await this.attendanceRepository.save(sessionPayload);

    const qrData = JSON.stringify({
      courseId,
      sessionId,
      expiredAt,
    });

    const qrImage = await QRCode.toDataURL(qrData);

    return { sessionId, qrImage };
  }
}
