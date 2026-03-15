import { IsNumber } from 'class-validator';

export class FindPersonalStatRequestDto {
  @IsNumber()
  courseId: number;
}
