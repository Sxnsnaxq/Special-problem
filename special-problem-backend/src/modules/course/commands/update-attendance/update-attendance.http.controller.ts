import { Body, Controller, Patch, UseGuards, HttpStatus } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { routesV1 } from 'src/configs/app.routes';
import { ManagementAuthGuard } from 'src/guards/management-auth.guard';
import { UpdateAttendanceCommand } from './update-attendance.command';
import { UpdateAttendanceRequestDto } from './update-attendance.request.dto';

type UpdateResult = { message: string };

@ApiTags(routesV1.attendence.managementTag)
@Controller(routesV1.version)
export class UpdateAttendanceHttpController {
  constructor(private readonly commandBus: CommandBus) {}

  @Patch(routesV1.attendence.managementRoot)
  @UseGuards(ManagementAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: "Update a student's attendance status by a teacher",
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Status updated successfully.',
  })
  async execute(
    @Body() body: UpdateAttendanceRequestDto,
  ): Promise<UpdateResult> {
    const command = new UpdateAttendanceCommand(body);

    return this.commandBus.execute<UpdateAttendanceCommand, UpdateResult>(
      command,
    );
  }
}
