import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsNotEmpty, IsNumber } from 'class-validator';
import { AttendanceStatusEnum } from 'src/libs/enums/attendence.enum';

export class UpdateAttendanceRequestDto {
  @ApiProperty({ description: 'ID of the course', example: 14 })
  @IsNumber()
  @IsNotEmpty()
  courseId: number;

  @ApiProperty({ description: 'ID of the student', example: 1 })
  @IsNumber()
  @IsNotEmpty()
  studentId: number;

  @ApiProperty({
    description: 'Date of the attendance record',
    example: '2025-10-13',
  })
  @IsDateString()
  @IsNotEmpty()
  date: string;

  @ApiProperty({
    description: 'The new attendance status',
    enum: AttendanceStatusEnum,
    example: AttendanceStatusEnum.PRESENT,
  })
  @IsEnum(AttendanceStatusEnum)
  @IsNotEmpty()
  status: AttendanceStatusEnum;
}
