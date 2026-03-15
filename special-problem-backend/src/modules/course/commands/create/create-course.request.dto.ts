import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCourseRequestDto {
  @ApiProperty({ example: 'CS101' })
  @IsNotEmpty()
  @IsString()
  courseCode: string;

  @ApiProperty({ example: 'Big Data' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ example: '700' })
  @IsNotEmpty()
  @IsString()
  section: string;

  @ApiProperty({ example: '4' })
  @IsNotEmpty()
  @IsString()
  year: string;

  @ApiPropertyOptional({
    example: 'CLS123456',
    description: 'The Class ID from the Google Sheet (optional)',
  })
  @IsOptional()
  @IsString()
  googleSheetClassId?: string;
}
