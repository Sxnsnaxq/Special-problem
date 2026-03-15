import {
  Controller,
  Get,
  HttpStatus,
  Param,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { routesV1 } from 'src/configs/app.routes';
import { PreOrManagementAuthGuard } from 'src/guards/pre-or-management-auth.guard';
import { FindOneCourseResponseSuccess } from './find-one-success.response';
import { FindOneCourseQuery } from './find-one.query';

@ApiTags(routesV1.course.managementTag)
@Controller(routesV1.version)
export class FindOneCourseHttpController {
  constructor(private readonly queryBus: QueryBus) {}

  @ApiOperation({ summary: 'Find Course by ID' })
  @ApiResponse({ status: HttpStatus.OK, type: FindOneCourseResponseSuccess })
  @ApiBearerAuth()
  @UseGuards(PreOrManagementAuthGuard)
  @Get(`${routesV1.course.managementRoot}/:id`)
  async execute(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<FindOneCourseResponseSuccess> {
    const query = new FindOneCourseQuery(id);
    return this.queryBus.execute<
      FindOneCourseQuery,
      FindOneCourseResponseSuccess
    >(query);
  }
}
