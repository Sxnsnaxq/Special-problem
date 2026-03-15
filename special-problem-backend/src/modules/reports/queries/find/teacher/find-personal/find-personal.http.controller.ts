import {
  Controller,
  Get,
  Query,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { routesV1 } from 'src/configs/app.routes';
import { ManagementAuthGuard } from 'src/guards/management-auth.guard';
import { FindPersonalStatService } from './find-personal.service';

@ApiTags(routesV1.report.managementTag)
@Controller(routesV1.version)
export class FindPersonalStatHttpController {
  constructor(
    private readonly findPersonalStatService: FindPersonalStatService,
  ) {}

  @ApiOperation({ summary: 'Find personal (teacher) attendance statistics' })
  @ApiResponse({ status: 200 })
  @ApiBearerAuth()
  @UseGuards(ManagementAuthGuard)
  @Get(`${routesV1.report.managementRoot}/personal-stat`)
  async execute(@Query('courseId', ParseIntPipe) courseId: number) {
    return this.findPersonalStatService.execute(courseId);
  }
}
