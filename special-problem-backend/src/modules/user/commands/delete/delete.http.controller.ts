import {
  Controller,
  Delete,
  HttpStatus,
  Param,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import {
  ApiOperation,
  ApiTags,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { routesV1 } from 'src/configs/app.routes';
import { DeleteUserCommand } from './delete.command';
import { ManagementAuthGuard } from 'src/guards/management-auth.guard';
import { IUser, User } from 'src/libs/decorators/user.decorator';
import { DeleteUserSuccessResponse } from './delete-success.response';

@ApiTags(routesV1.user.managementTag)
@Controller(routesV1.version)
export class DeleteUserHttpController {
  constructor(private readonly commandBus: CommandBus) {}

  @ApiOperation({ summary: 'Delete User' })
  @ApiResponse({ status: HttpStatus.OK, type: DeleteUserSuccessResponse })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST })
  @ApiBearerAuth()
  @UseGuards(ManagementAuthGuard)
  @Delete(`${routesV1.user.managementRoot}/:id`)
  async execute(
    @Param('id', ParseIntPipe) id: number,
    @User() user: IUser,
  ): Promise<DeleteUserSuccessResponse> {
    const command = new DeleteUserCommand({ id, user });
    return this.commandBus.execute(command);
  }
}
