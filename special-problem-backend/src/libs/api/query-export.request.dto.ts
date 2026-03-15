import { ApiProperty } from '@nestjs/swagger';
import { ExportFormatEnum } from '../enums/export-type.enum';
import { IsEnum, IsNotEmpty } from 'class-validator';

export class ExportQueryRequestDto {
  @ApiProperty({
    enum: ExportFormatEnum,
    example: ExportFormatEnum.CSV,
  })
  @IsEnum(ExportFormatEnum)
  @IsNotEmpty()
  readonly format: ExportFormatEnum;
}
