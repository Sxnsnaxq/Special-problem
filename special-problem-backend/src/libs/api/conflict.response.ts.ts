import { ApiProperty } from '@nestjs/swagger';

export class ResponseConflict {
  @ApiProperty({ example: 409 })
  readonly status: number;

  @ApiProperty({ example: 'Conflict' })
  readonly message: string;

  constructor(body: ResponseConflict) {
    this.status = body.status;
    this.message = body.message;
  }
}
