import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCheckinRequestDto {
  @ApiProperty({
    description: 'Session ID จาก QR code',
    example: 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d',
  })
  @IsString()
  @IsNotEmpty()
  sessionId: string;

  @ApiProperty({
    description: 'รหัสนิสิต',
    example: '63010001',
  })
  @IsString()
  @IsNotEmpty()
  studentCode: string;

  @ApiProperty({
    description: 'รหัสผ่านนิสิต',
    example: 'password123',
  })
  @IsString()
  @IsNotEmpty()
  password: string;
}
