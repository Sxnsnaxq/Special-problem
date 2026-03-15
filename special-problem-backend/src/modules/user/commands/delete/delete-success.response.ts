import { ApiProperty } from '@nestjs/swagger';
import { BaseResponse } from 'src/libs/api/base.response';

class DeleteUserSuccessResponseDto extends BaseResponse {
  @ApiProperty({ example: true })
  readonly success: boolean;
}

export class DeleteUserSuccessResponse {
  @ApiProperty({ type: () => DeleteUserSuccessResponseDto })
  readonly data: DeleteUserSuccessResponseDto;

  constructor(props: DeleteUserSuccessResponse) {
    this.data = props.data;
  }
}
