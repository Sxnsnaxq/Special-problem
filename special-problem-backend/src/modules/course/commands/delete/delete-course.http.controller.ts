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
import { ManagementAuthGuard } from 'src/guards/management-auth.guard';
import { IUser, User } from 'src/libs/decorators/user.decorator';
import { DeleteCourseSuccessResponse } from './delete-course-success.response';
import { DeleteCourseCommand } from './delete-course.command';

@ApiTags(routesV1.course.managementTag)
@Controller(routesV1.version)
export class DeleteCourseHttpController {
  constructor(private readonly commandBus: CommandBus) {}

  @ApiOperation({ summary: 'Delete Course' })
  @ApiResponse({ status: HttpStatus.OK, type: DeleteCourseSuccessResponse })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST })
  @ApiBearerAuth()
  @UseGuards(ManagementAuthGuard)
  @Delete(`${routesV1.course.managementRoot}/:id`)
  async execute(
    @Param('id', ParseIntPipe) id: number,
    @User() user: IUser,
  ): Promise<DeleteCourseSuccessResponse> {
    const command = new DeleteCourseCommand({ id, user });
    return this.commandBus.execute(command);
  }
}
