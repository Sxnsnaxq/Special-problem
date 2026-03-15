import { Injectable, BadRequestException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { CommandBus } from '@nestjs/cqrs';
import { AttendanceEntity } from 'src/entities/attendence.entity';
import { KuStudentRepository } from '../repositories/ku-student.repository';
import { KuStudentEntity } from 'src/entities/ku.entity';
import { CreateCheckinCommand } from '../commands/checkin.command';

@Injectable()
export class LoginCheckinService {
  constructor(
    private readonly kuStudentRepo: KuStudentRepository,
    private readonly commandBus: CommandBus,
  ) {}

  async loginAndCheckin(
    sessionId: string,
    studentCode: string,
    password: string,
  ): Promise<AttendanceEntity> {
    const student: KuStudentEntity | null =
      await this.kuStudentRepo.findByStudentCode(studentCode);
    if (!student)
      throw new BadRequestException('รหัสนิสิตหรือรหัสผ่านไม่ถูกต้อง');

    let isPasswordMatch = false;
    try {
      isPasswordMatch = await bcrypt.compare(password, student.passwordHash);
    } catch {
      throw new BadRequestException('รหัสนิสิตหรือรหัสผ่านไม่ถูกต้อง');
    }

    if (!isPasswordMatch)
      throw new BadRequestException('รหัสนิสิตหรือรหัสผ่านไม่ถูกต้อง');

    const command = new CreateCheckinCommand(sessionId, student.id);
    return await this.commandBus.execute<
      CreateCheckinCommand,
      AttendanceEntity
    >(command);
  }
}
