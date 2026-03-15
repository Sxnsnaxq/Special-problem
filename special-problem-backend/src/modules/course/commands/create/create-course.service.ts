import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { BadRequestException, Injectable } from '@nestjs/common';
import { CourseRepository } from '../../repositories/course.repository';
import { CreateCourseCommand } from './create-course.command';
import { CourseEntity } from 'src/entities/course.entity';
import { UserEntity } from 'src/entities/user.entity';
import { DataResponseBase } from 'src/libs/api/data.response.base';

@CommandHandler(CreateCourseCommand)
@Injectable()
export class CreateCourseService
  implements
    ICommandHandler<CreateCourseCommand, DataResponseBase<CourseEntity>>
{
  constructor(private readonly courses: CourseRepository) {}

  async execute(
    command: CreateCourseCommand,
  ): Promise<DataResponseBase<CourseEntity>> {
    const { courseCode, name, section, year, user } = command;

    const dup = await this.courses.findOne({
      courseCode,
      section,
    });

    if (dup) {
      throw new BadRequestException(
        `รายวิชา ${courseCode} (sec ${section}) มีอยู่แล้ว`,
      );
    }

    const payload: Partial<CourseEntity> = {
      courseCode,
      name: name.trim(),
      section,
      year,
      user: { id: user.id } as UserEntity,
    };

    const saved = await this.courses.save(payload);
    return new DataResponseBase(saved);
  }
}
