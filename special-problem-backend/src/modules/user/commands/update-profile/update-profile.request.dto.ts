import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class UpdateUserProfileRequestDto {
  @ApiPropertyOptional({ example: 'Example firstName' })
  @IsString()
  @IsOptional()
  firstName?: string;

  @ApiPropertyOptional({ example: 'Example lastName' })
  @IsString()
  @IsOptional()
  lastName?: string;

  @ApiPropertyOptional({ example: 'example@email.com' })
  @IsString()
  @IsOptional()
  email?: string;
}
