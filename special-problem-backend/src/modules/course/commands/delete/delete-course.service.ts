import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { DataResponseBase } from 'src/libs/api/data.response.base';
import { BadRequestException } from '@nestjs/common';
import { DeleteCourseCommand } from './delete-course.command';
import { CourseRepository } from '../../repositories/course.repository';
import { CourseService } from '../../services/course.service';

@CommandHandler(DeleteCourseCommand)
export class DeleteCourseService
  implements ICommandHandler<DeleteCourseCommand>
{
  constructor(
    private readonly courseRepository: CourseRepository,
    private readonly courseService: CourseService,
  ) {}

  async execute(command: DeleteCourseCommand): Promise<any> {
    const course = await this.courseRepository.findOne({
      id: command.id,
    });

    console.log(course);
    if (!course) {
      throw new BadRequestException(
        `ไม่พบรายวิชา ${command.id} หรือถูกลบไปแล้ว`,
      );
    }

    await this.courseRepository.delete({ id: command.id });

    return new DataResponseBase(true);
  }
}
