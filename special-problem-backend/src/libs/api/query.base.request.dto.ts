import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsEnum } from 'class-validator';
import { SortOrderEnum } from '../enums/sort-order.enum';

export class QueryBaseRequestDto {
  @ApiPropertyOptional({
    example: 'id',
    description: 'Sort by field name',
  })
  @IsString()
  @IsOptional()
  readonly sortBy?: string;

  @ApiPropertyOptional({
    enum: SortOrderEnum,
    example: SortOrderEnum.DESC,
  })
  @IsEnum(SortOrderEnum)
  @IsOptional()
  readonly sortOrder?: SortOrderEnum;
}
