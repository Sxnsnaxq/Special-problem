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
import { FindUserProfileResponseSuccess } from './find-profile-success.response';
import { FindUserProfileQuery } from './find-profile.query';

@ApiTags(routesV1.user.managementTag)
@Controller(routesV1.version)
export class FindUserProfileHttpController {
  constructor(private readonly queryBus: QueryBus) {}

  @ApiOperation({ summary: 'Find User Profile' })
  @ApiResponse({ status: HttpStatus.OK, type: FindUserProfileResponseSuccess })
  @ApiBearerAuth()
  @UseGuards(PreOrManagementAuthGuard)
  @Get(`${routesV1.user.managementRoot}/find/profile/:id`)
  async execute(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<FindUserProfileResponseSuccess> {
    const query = new FindUserProfileQuery(id);
    return this.queryBus.execute<
      FindUserProfileQuery,
      FindUserProfileResponseSuccess
    >(query);
  }
}
