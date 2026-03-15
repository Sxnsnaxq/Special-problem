import { ApiProperty } from '@nestjs/swagger';
import { BaseResponse } from 'src/libs/api/base.response';

class UpdateUserSuccessResponseDto extends BaseResponse {
  @ApiProperty({ example: 'Update Name' })
  readonly name: string;
}

export class UpdateUserSuccessResponse {
  @ApiProperty({ type: () => UpdateUserSuccessResponseDto })
  readonly data: UpdateUserSuccessResponseDto;

  constructor(props: UpdateUserSuccessResponse) {
    this.data = props.data;
  }
}
