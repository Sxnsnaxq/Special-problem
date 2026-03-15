import {
  Controller,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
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
import { IUser, User } from 'src/libs/decorators/user.decorator';
import { CreateSessionCommand } from './create-session.command';

@ApiTags(routesV1.course.managementTag)
@Controller(routesV1.version)
export class CreateSessionHttpController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post(routesV1.course.session)
  @UseGuards(ManagementAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new check-in session for a course' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Session created successfully and sessionId is returned.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Course with the specified ID not found.',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'User is not authenticated.',
  })
  async execute(
    @Param('id', ParseIntPipe) courseId: number,
    @User() user: IUser,
  ): Promise<{ sessionId: string }> {
    const command = new CreateSessionCommand({ courseId, user });

    return this.commandBus.execute(command);
  }
}
