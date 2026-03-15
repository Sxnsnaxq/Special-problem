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
import { GetAttendanceListQuery } from './get-attendance-list.query';

type AttendanceListItem = {
  id: number;
  name: string;
  studentCode: string;
  status: string;
  checkinTime: Date;
};

@ApiTags(routesV1.attendence.managementTag)
@Controller(routesV1.version)
export class GetAttendanceListHttpController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get(routesV1.attendence.managementRoot)
  @UseGuards(ManagementAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Get a course's daily attendance list" })
  async execute(
    @Query('courseId', ParseIntPipe) courseId: number,
  ): Promise<AttendanceListItem[]> {
    const query = new GetAttendanceListQuery(courseId);
    return this.queryBus.execute<GetAttendanceListQuery, AttendanceListItem[]>(
      query,
    );
  }
}
