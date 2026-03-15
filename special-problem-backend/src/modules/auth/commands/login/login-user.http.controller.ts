import { Controller, HttpStatus, Body, Post } from '@nestjs/common';
import { ApiOperation, ApiTags, ApiResponse } from '@nestjs/swagger';
import { CommandBus } from '@nestjs/cqrs';
import { routesV1 } from 'src/configs/app.routes';
import { LoginUserDto } from './login-user.request.dto';
import { LoginUserCommand } from './login-user.command';
import { DataResponseBase } from 'src/libs/api/data.response.base';
import { UserEntity } from 'src/entities/user.entity';

type JwtOut = { accessToken: string; expireIn: number };

@ApiTags(routesV1.auth.managementTag)
@Controller(routesV1.version)
export class LoginUserHttpController {
  constructor(private readonly commandBus: CommandBus) {}

  @ApiOperation({ summary: 'Login User' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST })
  @Post(`${routesV1.auth.managementRoot}/login`)
  async execute(
    @Body() body: LoginUserDto,
  ): Promise<
    DataResponseBase<{ user: Omit<UserEntity, 'password'>; token: JwtOut }>
  > {
    const command = new LoginUserCommand(body);
    return this.commandBus.execute(command);
  }
}
