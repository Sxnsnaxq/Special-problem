import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';
import { QueryBaseRequestDto } from './query.base.request.dto';

export class PaginatedQueryRequestDto extends QueryBaseRequestDto {
  @ApiPropertyOptional({
    example: 10,
    description: 'Specifies a limit of returned records',
  })
  @IsInt()
  @Min(1)
  @Max(300)
  @Type(() => Number)
  @IsOptional()
  readonly limit?: number;

  @ApiPropertyOptional({
    example: 1,
    description: 'Page number',
  })
  @IsInt()
  @Min(1)
  @Max(99999)
  @Type(() => Number)
  @IsOptional()
  readonly page?: number;
}
