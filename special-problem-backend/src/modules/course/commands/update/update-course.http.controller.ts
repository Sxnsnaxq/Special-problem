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
import { IUser, User } from 'src/libs/decorators/user.decorator';
import { UpdateCourseSuccessResponse } from './update-course-success.response';
import { UpdateCourseRequestDto } from './update-course.request.dto';
import { UpdateCourseCommand } from './update-course.command';

@ApiTags(routesV1.course.managementTag)
@Controller(routesV1.version)
export class UpdateCourseHttpController {
  constructor(private readonly commandBus: CommandBus) {}

  @ApiOperation({ summary: 'Update Course' })
  @ApiResponse({ status: HttpStatus.OK, type: UpdateCourseSuccessResponse })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST })
  @ApiBearerAuth()
  @UseGuards(ManagementAuthGuard)
  @Put(`${routesV1.course.managementRoot}/:id`)
  async execute(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateCourseRequestDto,
    @User() user: IUser,
  ): Promise<UpdateCourseSuccessResponse> {
    const command = new UpdateCourseCommand({ id, update: body, user });
    return this.commandBus.execute(command);
  }
}
