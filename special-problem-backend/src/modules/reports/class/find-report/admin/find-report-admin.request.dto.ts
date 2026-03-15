import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsEnum, IsOptional } from 'class-validator';
import { AttendanceStatusEnum } from 'src/libs/enums/attendence.enum';

export class FindReportAdminRequestDto {
  @ApiPropertyOptional({
    enum: AttendanceStatusEnum,
    example: AttendanceStatusEnum.PRESENT,
  })
  @IsOptional()
  @IsEnum(AttendanceStatusEnum)
  readonly status?: AttendanceStatusEnum;

  @ApiPropertyOptional({ example: '2025-10-10' })
  @IsOptional()
  @IsDate()
  @Type(() => Date)
  readonly startDate?: Date;

  @ApiPropertyOptional({ example: '2025-10-10' })
  @IsOptional()
  @IsDate()
  @Type(() => Date)
  readonly endDate?: Date;
}
