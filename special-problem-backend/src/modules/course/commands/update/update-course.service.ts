import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { BadRequestException } from '@nestjs/common';
import { DataResponseBase } from 'src/libs/api/data.response.base';
import { UpdateCourseCommand } from './update-course.command';
import { CourseRepository } from '../../repositories/course.repository';

@CommandHandler(UpdateCourseCommand)
export class UpdateCourseService
  implements ICommandHandler<UpdateCourseCommand>
{
  constructor(private readonly courses: CourseRepository) {}

  async execute({ id, update }: UpdateCourseCommand) {
    const { affected } = await this.courses.update({ id }, { ...update });

    if (!affected) {
      throw new BadRequestException(`ไม่พบรายวิชา ${id} ในระบบ`);
    }

    const data = await this.courses.findById(id);
    return new DataResponseBase(data);
  }
}
