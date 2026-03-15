import { ApiProperty } from '@nestjs/swagger';
import { StatusEnum } from '../enums/status.enum';

class AuthorResponse {
  @ApiProperty({ example: 2 })
  readonly id: number;

  @ApiProperty({ example: 'Admin' })
  readonly firstName: string;

  @ApiProperty({ example: 'Admin' })
  readonly lastName: string;
}

export class BaseResponse {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: '2024-04-05T00:59:19.009Z' })
  createdAt: string;

  @ApiProperty({ example: '2024-04-05T00:59:19.009Z' })
  updatedAt: string;

  @ApiProperty({ example: null })
  deletedAt: string;

  @ApiProperty({ type: () => AuthorResponse })
  createdBy: AuthorResponse;

  @ApiProperty({ type: () => AuthorResponse })
  updatedBy: AuthorResponse;

  @ApiProperty({ example: StatusEnum.ACTIVE })
  status: StatusEnum;
}
