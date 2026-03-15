import { ApiProperty } from '@nestjs/swagger';
import { BaseResponse } from 'src/libs/api/base.response';

export class CourseData {
  @ApiProperty({ example: 'Sample Name' })
  readonly name: string;

  constructor(props: CourseData) {
    this.name = props.name;
  }
}

export class FindOneCourseResponseSuccess extends BaseResponse {
  @ApiProperty({ type: () => CourseData })
  readonly data!: CourseData;

  constructor(props: { data: CourseData }) {
    super();
    this.data = props.data;
  }
}
