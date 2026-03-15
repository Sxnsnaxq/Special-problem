import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { NotFoundException } from '@nestjs/common';
import { DataResponseBase } from 'src/libs/api/data.response.base';
import { FindOneCourseQuery } from './find-one.query';
import { CourseService } from '../../services/course.service';
import { CourseRepository } from '../../repositories/course.repository';
import { CourseEntity } from 'src/entities/course.entity';

@QueryHandler(FindOneCourseQuery)
export class FindOneCourseService implements IQueryHandler<FindOneCourseQuery> {
  constructor(
    private readonly courseService: CourseService,
    private readonly courseRepository: CourseRepository,
  ) {}

  async execute(
    query: FindOneCourseQuery,
  ): Promise<DataResponseBase<Omit<CourseEntity, 'password'>>> {
    const course = await this.courseRepository.findById(query.id);

    if (!course) {
      throw new NotFoundException(`ไม่พบหลักสูตร ${query.id} ในระบบ`);
    }

    return new DataResponseBase(course);
  }
}
