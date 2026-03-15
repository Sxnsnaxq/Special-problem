import { Controller, Get, HttpStatus, Query, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { routesV1 } from 'src/configs/app.routes';
import { ManagementAuthGuard } from 'src/guards/management-auth.guard';
import { FindStatPerDateTeacherService } from './find-stat-per-date.service';

@ApiTags(routesV1.report.managementTag)
@Controller(routesV1.version)
export class FindStatPerDateTeacherHttpController {
  constructor(
    private readonly findStatPerDateService: FindStatPerDateTeacherService,
  ) {}

  @ApiOperation({ summary: 'Find attendance statistics by date (Teacher)' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiBearerAuth()
  @UseGuards(ManagementAuthGuard)
  @Get(`${routesV1.report.managementRoot}/stat-per-date`)
  async execute(
    @Query('courseId') courseId: number,
    @Query('date') date: string,
  ) {
    return this.findStatPerDateService.execute(courseId, date);
  }
}
