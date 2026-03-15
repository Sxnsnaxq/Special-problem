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
import { FindUserResponseSuccess } from './find-one.success.response';
import { PreOrManagementAuthGuard } from 'src/guards/pre-or-management-auth.guard';
import { FindUserQuery } from './find-one.query';

@ApiTags(routesV1.user.managementTag)
@Controller(routesV1.version)
export class FindUserHttpController {
  constructor(private readonly queryBus: QueryBus) {}

  @ApiOperation({ summary: 'Find User by ID' })
  @ApiResponse({ status: HttpStatus.OK, type: FindUserResponseSuccess })
  @ApiBearerAuth()
  @UseGuards(PreOrManagementAuthGuard)
  @Get(`${routesV1.user.managementRoot}/:id`)
  async execute(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<FindUserResponseSuccess> {
    const query = new FindUserQuery(id);
    return this.queryBus.execute<FindUserQuery, FindUserResponseSuccess>(query);
  }
}
