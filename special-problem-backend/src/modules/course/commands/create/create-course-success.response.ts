import { ApiProperty } from '@nestjs/swagger';
import { BaseResponse } from 'src/libs/api/base.response';

class CreateCourseSuccessResponseDto extends BaseResponse {
  @ApiProperty({ example: 'Example Name' })
  readonly name: string;
}

export class CreateCourseSuccessResponse {
  @ApiProperty({ type: () => CreateCourseSuccessResponseDto })
  readonly data: CreateCourseSuccessResponseDto;

  constructor(props: CreateCourseSuccessResponse) {
    this.data = props.data;
  }
}
