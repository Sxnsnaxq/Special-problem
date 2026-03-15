import {
  Body,
  Controller,
  Post,
  HttpStatus,
  BadRequestException,
} from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { routesV1 } from 'src/configs/app.routes';
import { AttendanceEntity } from 'src/entities/attendence.entity';
import { SubmitCheckinSuccessResponse } from './checkin-success.response';
import { CreateCheckinRequestDto } from './checkin.request.dto';
import { CreateCheckinCommand } from './checkin.command';
import { StudentRepository } from '../repositories/student.repository';

@ApiTags(routesV1.checkin.publicTag)
@Controller(routesV1.version)
export class LoginCheckinHttpController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly studentRepo: StudentRepository,
  ) {}

  @Post(routesV1.checkin.publicRoot)
  @ApiOperation({ summary: 'Login and submit attendance' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    type: SubmitCheckinSuccessResponse,
  })
  async execute(
    @Body() body: CreateCheckinRequestDto,
  ): Promise<SubmitCheckinSuccessResponse> {
    const { sessionId, studentCode, password } = body;

    const student = await this.studentRepo.findOne({ studentCode });
    if (!student || student.password !== password) {
      throw new BadRequestException('รหัสนิสิตหรือรหัสผ่านไม่ถูกต้อง');
    }

    const command = new CreateCheckinCommand(sessionId, student.id);

    const result = await this.commandBus.execute<
      CreateCheckinCommand,
      AttendanceEntity
    >(command);

    return new SubmitCheckinSuccessResponse({ data: result });
  }
}
