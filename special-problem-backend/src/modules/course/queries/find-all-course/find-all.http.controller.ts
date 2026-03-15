import { Controller, Get, HttpStatus, UseGuards } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import {
  ApiOperation,
  ApiTags,
  ApiBearerAuth,
  ApiResponse,
} from '@nestjs/swagger';
import { routesV1 } from 'src/configs/app.routes';
import { ManagementAuthGuard } from 'src/guards/management-auth.guard';
import { IUser, User } from 'src/libs/decorators/user.decorator';
import { FindCourseQuery } from './find-all.query';
import { CourseEntity } from 'src/entities/course.entity';
import { DataResponseBase } from 'src/libs/api/data.response.base';

@ApiTags(routesV1.course.managementTag)
@Controller(routesV1.version)
export class FindCourseHttpController {
  constructor(private readonly queryBus: QueryBus) {}

  @ApiOperation({ summary: 'Find All Courses' })
  @ApiResponse({ status: HttpStatus.OK, type: [CourseEntity] })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST })
  @ApiBearerAuth()
  @UseGuards(ManagementAuthGuard)
  @Get(`${routesV1.course.managementRoot}`)
  async execute(
    @User() user: IUser,
  ): Promise<DataResponseBase<CourseEntity[]>> {
    return this.queryBus.execute(new FindCourseQuery(user.id));
  }
}
