import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class SetPasswordUserDto {
  @ApiProperty({ example: 'example@email.com' })
  @IsNotEmpty()
  @IsString()
  email: string;

  @ApiProperty({ example: 'Admin123' })
  @IsNotEmpty()
  @IsString()
  password: string;

  @ApiProperty({ example: 'ConfirmAdmin123' })
  @IsNotEmpty()
  @IsString()
  confirmPassword: string;

  @ApiPropertyOptional({
    example: '276ae49e7aaac5f892021bf1bd7b156fb275540048577fd54c57935ecb2f36b9',
  })
  @IsOptional()
  @IsString()
  token?: string;
}
