import { Controller, HttpStatus, Body, Put } from '@nestjs/common';
import { ApiOperation, ApiTags, ApiResponse } from '@nestjs/swagger';
import { CommandBus } from '@nestjs/cqrs';
import { routesV1 } from 'src/configs/app.routes';
import { SetPasswordUserDto } from './set-password.request.dto';
import { SetPasswordUserCommand } from './set-password.command';
import { DataResponseBase } from 'src/libs/api/data.response.base';
import { UserEntity } from 'src/entities/user.entity';

@ApiTags(routesV1.auth.managementTag)
@Controller(routesV1.version)
export class SetPasswordUserHttpController {
  constructor(private readonly commandBus: CommandBus) {}

  @ApiOperation({ summary: 'Set Password User' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST })
  @Put(`${routesV1.auth.managementRoot}/set-password`)
  async execute(
    @Body() body: SetPasswordUserDto,
  ): Promise<DataResponseBase<{ user: Omit<UserEntity, 'password'> }>> {
    const command = new SetPasswordUserCommand(body);
    return this.commandBus.execute(command);
  }
}
