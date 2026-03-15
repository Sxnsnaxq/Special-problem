import { ApiProperty } from '@nestjs/swagger';
import { BaseResponse } from 'src/libs/api/base.response';

class DeleteCourseSuccessResponseDto extends BaseResponse {
  @ApiProperty({ example: true })
  readonly success: boolean;
}

export class DeleteCourseSuccessResponse {
  @ApiProperty({ type: () => DeleteCourseSuccessResponseDto })
  readonly data: DeleteCourseSuccessResponseDto;

  constructor(props: DeleteCourseSuccessResponse) {
    this.data = props.data;
  }
}
