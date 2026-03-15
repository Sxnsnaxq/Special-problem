import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { UserRoleEnum } from '../enums/user-role.enum';
import { Request } from 'express';

export interface IUser {
  id: number;
  fullName: string;
  email: string;
  role: UserRoleEnum;
  clusterId?: number;
}
export interface IRequestUser extends Request {
  user: IUser;
}

export interface IUserCreate {
  createdBy: IUser;
  updatedBy: IUser;
  updatedAt: string;
}

export interface IUserUpdate {
  updatedBy: IUser;
  updatedAt: string;
}

export interface IUserDelete {
  deletedBy: IUser;
  deletedAt: string;
}

export interface IUserApprove {
  approvedBy: IUser;
  approvedAt: string;
}

export const User = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
