import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { FindCourseQuery } from './find-all.query';
import { CourseRepository } from '../../repositories/course.repository';
import { DataResponseBase } from 'src/libs/api/data.response.base';
import { CourseEntity } from 'src/entities/course.entity';

@QueryHandler(FindCourseQuery)
export class FindCourseService
  implements IQueryHandler<FindCourseQuery, DataResponseBase<CourseEntity[]>>
{
  constructor(private readonly courseRepository: CourseRepository) {}

  async execute(
    query: FindCourseQuery,
  ): Promise<DataResponseBase<CourseEntity[]>> {
    const { userId } = query;

    const courses = await this.courseRepository
      .qb('c')
      .where('c.userId = :userId', { userId })
      .andWhere('c.deleted_at IS NULL')
      .orderBy('c.created_at', 'DESC')
      .getMany();

    return new DataResponseBase(courses);
  }
}
