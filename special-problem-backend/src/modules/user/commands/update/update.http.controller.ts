import {
  Body,
  Controller,
  HttpStatus,
  Param,
  ParseIntPipe,
  Put,
  UseGuards,
} from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { routesV1 } from 'src/configs/app.routes';
import { ManagementAuthGuard } from 'src/guards/management-auth.guard';
import { UpdateUserCommand } from './update.command';
import { IUser, User } from 'src/libs/decorators/user.decorator';
import { UpdateUserRequestDto } from './update.request.dto';
import { UpdateUserSuccessResponse } from './update-success.response';

@ApiTags(routesV1.user.managementTag)
@Controller(routesV1.version)
export class UpdateUserHttpController {
  constructor(private readonly commandBus: CommandBus) {}

  @ApiOperation({ summary: 'Update User' })
  @ApiResponse({ status: HttpStatus.OK, type: UpdateUserSuccessResponse })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST })
  @ApiBearerAuth()
  @UseGuards(ManagementAuthGuard)
  @Put(`${routesV1.user.managementRoot}/:id`)
  async execute(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateUserRequestDto,
    @User() user: IUser,
  ): Promise<UpdateUserSuccessResponse> {
    const command = new UpdateUserCommand({ id, update: body, user });
    return this.commandBus.execute(command);
  }
}
