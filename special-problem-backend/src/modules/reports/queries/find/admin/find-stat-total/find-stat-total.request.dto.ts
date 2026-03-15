import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class FindStatTotalDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  courseId: number;

  @ApiProperty({ example: '2025-10-01', required: false })
  @IsOptional()
  @IsString()
  startDate?: string;

  @ApiProperty({ example: '2025-10-01', required: false })
  @IsOptional()
  @IsString()
  endDate?: string;
}
