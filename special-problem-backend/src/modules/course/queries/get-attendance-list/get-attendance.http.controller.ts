import {
  Controller,
  Get,
  Query,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { routesV1 } from 'src/configs/app.routes';
import { ManagementAuthGuard } from 'src/guards/management-auth.guard';
import { GetAttendanceQuery } from './get-attendance.query';

type AttendanceListItem = {
  id: number;
  first_name: string;
  last_name: string;
  studentCode: string;
  status: string;
  checkinTime: Date;
};

@ApiTags(routesV1.attendence.managementTag)
@Controller(routesV1.version)
export class GetAttendanceHttpController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get(`${routesV1.attendence.managementRoot}/daily`)
  @UseGuards(ManagementAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get students who have checked in for a specific day',
  })
  async execute(
    @Query('courseId', ParseIntPipe) courseId: number,
    @Query('date') date: string,
  ): Promise<AttendanceListItem[]> {
    const query = new GetAttendanceQuery(courseId, date);
    return this.queryBus.execute<GetAttendanceQuery, AttendanceListItem[]>(
      query,
    );
  }
}
