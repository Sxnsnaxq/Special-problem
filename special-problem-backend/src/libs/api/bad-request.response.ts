import { ApiProperty } from '@nestjs/swagger';

export class ResponseBadRequest {
  @ApiProperty({ example: 400 })
  readonly status: number;

  @ApiProperty({ example: 'Bad Request' })
  readonly message: string;

  constructor(body: ResponseBadRequest) {
    this.status = body?.status;
    this.message = body?.message;
  }
}
