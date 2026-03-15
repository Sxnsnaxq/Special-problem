import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { UserRoleEnum } from 'src/libs/enums/user-role.enum';

export class CreateUserRequestDto {
  @ApiProperty({ example: 'Example firstName' })
  @IsNotEmpty()
  @IsString()
  firstName: string;

  @ApiProperty({ example: 'Example lastName' })
  @IsNotEmpty()
  @IsString()
  lastName: string;

  @ApiProperty({ example: 'example@email.com' })
  @IsNotEmpty()
  @IsString()
  email: string;

  @ApiProperty({
    enum: UserRoleEnum,
    example: UserRoleEnum.TEACHER,
  })
  @IsEnum(UserRoleEnum)
  @IsNotEmpty()
  role: UserRoleEnum;
}
