import { Body, Controller, HttpStatus, Post, UseGuards } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import {
  ApiOperation,
  ApiTags,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { routesV1 } from 'src/configs/app.routes';
import { ManagementAuthGuard } from 'src/guards/management-auth.guard';
import { IUser, User } from 'src/libs/decorators/user.decorator';
import { CreateCourseRequestDto } from './create-course.request.dto';
import { CreateCourseCommand } from './create-course.command';
import { CreateCourseSuccessResponse } from './create-course-success.response';

@ApiTags(routesV1.course.managementTag)
@Controller(routesV1.version)
export class CreateCourseHttpController {
  constructor(private readonly commandBus: CommandBus) {}

  @ApiOperation({ summary: 'Create Course' })
  @ApiResponse({ status: HttpStatus.OK, type: CreateCourseSuccessResponse })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST })
  @ApiBearerAuth()
  @UseGuards(ManagementAuthGuard)
  @Post(routesV1.course.managementRoot)
  async execute(
    @Body() body: CreateCourseRequestDto,
    @User() user: IUser,
  ): Promise<CreateCourseSuccessResponse> {
    const command = new CreateCourseCommand({ ...body, user });
    return this.commandBus.execute(command);
  }
}
