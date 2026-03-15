import { Body, Controller, HttpStatus, Put, UseGuards } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { routesV1 } from 'src/configs/app.routes';
import { ManagementAuthGuard } from 'src/guards/management-auth.guard';
import { UpdateUserProfileCommand } from './update-profile.command';
import { IUser, User } from 'src/libs/decorators/user.decorator';
import { UpdateUserProfileRequestDto } from './update-profile.request.dto';
import { UpdateUserSuccessResponse } from './update-profile-success.response';

@ApiTags(routesV1.user.managementTag)
@Controller(routesV1.version)
export class UpdateUserProfileHttpController {
  constructor(private readonly commandBus: CommandBus) {}

  @ApiOperation({ summary: 'Update User Profile' })
  @ApiResponse({ status: HttpStatus.OK, type: UpdateUserSuccessResponse })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST })
  @ApiBearerAuth()
  @UseGuards(ManagementAuthGuard)
  @Put(`${routesV1.user.managementRoot}`)
  async execute(
    @Body() body: UpdateUserProfileRequestDto,
    @User() user: IUser,
  ): Promise<UpdateUserSuccessResponse> {
    const command = new UpdateUserProfileCommand({ update: body, user });
    return this.commandBus.execute(command);
  }
}
