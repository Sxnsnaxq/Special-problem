import { IsNumber } from 'class-validator';

export class FindPersonalStatAdminRequestDto {
  @IsNumber()
  courseId: number;
}
