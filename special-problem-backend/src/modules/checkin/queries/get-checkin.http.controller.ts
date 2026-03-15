import { Controller, Get, Param } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { FindOneCheckinQuery } from './get-checkin.query';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { routesV1 } from 'src/configs/app.routes';
import { CourseEntity } from 'src/entities/course.entity';
import { StudentEntity } from 'src/entities/student.entity';

type GetCheckinDataResult = {
  courseInfo: CourseEntity;
  students: StudentEntity[];
};

@ApiTags('Check-in')
@Controller(routesV1.version)
export class FindOneCheckinHttpController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get(routesV1.checkin.findOne)
  @ApiOperation({ summary: 'Get data for a check-in session' })
  async execute(
    @Param('sessionId') sessionId: string,
  ): Promise<GetCheckinDataResult> {
    const query = new FindOneCheckinQuery(sessionId);

    return this.queryBus.execute<FindOneCheckinQuery, GetCheckinDataResult>(
      query,
    );
  }
}
