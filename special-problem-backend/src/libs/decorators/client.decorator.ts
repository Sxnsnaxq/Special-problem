import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export interface IStudent {
  id: number;
  studentCode: string;
  firstName: string;
  lastName: string;
  email?: string;
}

export const Student = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
