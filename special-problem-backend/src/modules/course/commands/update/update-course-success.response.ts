import { ApiProperty } from '@nestjs/swagger';
import { BaseResponse } from 'src/libs/api/base.response';

class UpdateCourseSuccessResponseDto extends BaseResponse {
  @ApiProperty({ example: 'Update Course Name' })
  readonly name: string;
}

export class UpdateCourseSuccessResponse {
  @ApiProperty({ type: () => UpdateCourseSuccessResponseDto })
  readonly data: UpdateCourseSuccessResponseDto;

  constructor(props: UpdateCourseSuccessResponse) {
    this.data = props.data;
  }
}
