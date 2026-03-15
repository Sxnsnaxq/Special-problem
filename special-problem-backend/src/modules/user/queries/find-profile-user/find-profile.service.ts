import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { NotFoundException } from '@nestjs/common';
import { DataResponseBase } from 'src/libs/api/data.response.base';
import { UserRepository } from '../../repositories/user.repository';
import { FindUserProfileQuery } from './find-profile.query';

interface UserProfileDto {
  id: number;
  fullName: string;
  email: string;
  role: string;
  isAdmin: boolean;
  activeStatus: string;
}

@QueryHandler(FindUserProfileQuery)
export class FindUserProfileService
  implements
    IQueryHandler<FindUserProfileQuery, DataResponseBase<UserProfileDto>>
{
  constructor(private readonly userRepository: UserRepository) {}

  async execute(
    query: FindUserProfileQuery,
  ): Promise<DataResponseBase<UserProfileDto>> {
    const user = await this.userRepository.findById(query.id);

    if (!user) {
      throw new NotFoundException(`ไม่พบผู้ใช้ ${query.id} ในระบบ`);
    }

    const dto: UserProfileDto = {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      isAdmin: user.isAdmin,
      activeStatus: user.activeStatus,
    };

    return new DataResponseBase<UserProfileDto>(dto);
  }
}
