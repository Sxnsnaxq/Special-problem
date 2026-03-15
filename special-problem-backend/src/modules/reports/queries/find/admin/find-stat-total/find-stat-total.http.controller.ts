import { Controller, Get, HttpStatus, Query, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { routesV1 } from 'src/configs/app.routes';
import { ManagementAuthGuard } from 'src/guards/management-auth.guard';
import { FindTotalService } from './find-stat-total.service';

@ApiTags(routesV1.report.managementTag)
@Controller(routesV1.version)
export class FindStatTotalAdminHttpController {
  constructor(private readonly findStatTotalService: FindTotalService) {}

  @ApiOperation({ summary: 'Find attendance statistics (daily or total)' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiBearerAuth()
  @UseGuards(ManagementAuthGuard)
  @Get(`${routesV1.report.managementRoot}/stat-total`)
  async execute(
    @Query('courseId') courseId: number,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    return this.findStatTotalService.execute(courseId, startDate, endDate);
  }
}
