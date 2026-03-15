import { ApiProperty } from '@nestjs/swagger';
import { BaseResponse } from 'src/libs/api/base.response';

class CreateUserSuccessResponseDto extends BaseResponse {
  @ApiProperty({ example: 'Example Name' })
  readonly name: string;
}

export class CreateUserSuccessResponse {
  @ApiProperty({ type: () => CreateUserSuccessResponseDto })
  readonly data: CreateUserSuccessResponseDto;

  constructor(props: CreateUserSuccessResponse) {
    this.data = props.data;
  }
}
