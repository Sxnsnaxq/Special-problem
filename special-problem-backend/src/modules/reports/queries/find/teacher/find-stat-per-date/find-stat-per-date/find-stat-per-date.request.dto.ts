import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class FindStatPerDateTeacherDto {
  @ApiProperty({ description: 'Course ID' })
  @IsNumber()
  courseId: number;

  @ApiProperty({ description: 'Date in YYYY-MM-DD format', required: false })
  @IsOptional()
  @IsString()
  date: string;
}
