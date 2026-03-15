import { ApiProperty } from '@nestjs/swagger';
import { BaseResponse } from 'src/libs/api/base.response';

export class UserData {
  @ApiProperty({ example: 'Sample Name' })
  readonly name: string;

  constructor(props: UserData) {
    this.name = props.name;
  }
}

export class FindUserProfileResponseSuccess extends BaseResponse {
  @ApiProperty({ type: () => UserData })
  readonly data!: UserData;

  constructor(props: { data: UserData }) {
    super();
    this.data = props.data;
  }
}
