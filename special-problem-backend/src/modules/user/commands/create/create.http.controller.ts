import { Body, Controller, HttpStatus, Post } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { ApiOperation, ApiTags, ApiResponse } from '@nestjs/swagger';
import { routesV1 } from 'src/configs/app.routes';
import { CreateUserCommand } from './create.command';
import { IUser, User } from 'src/libs/decorators/user.decorator';
import { CreateUserSuccessResponse } from './create-success.response';
import { CreateUserRequestDto } from './create.request.dto';

@ApiTags(routesV1.user.managementTag)
@Controller(routesV1.version)
export class CreateUserHttpController {
  constructor(private readonly commandBus: CommandBus) {}

  @ApiOperation({ summary: 'Create New User' })
  @ApiResponse({ status: HttpStatus.OK, type: CreateUserSuccessResponse })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST })
  @Post(routesV1.user.managementRoot)
  async execute(
    @Body() body: CreateUserRequestDto,
    @User() user: IUser,
  ): Promise<CreateUserSuccessResponse> {
    const command = new CreateUserCommand({ ...body, user });
    return this.commandBus.execute(command);
  }
}
