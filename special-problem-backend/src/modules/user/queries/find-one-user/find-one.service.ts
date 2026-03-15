import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { NotFoundException } from '@nestjs/common';
import { DataResponseBase } from 'src/libs/api/data.response.base';
import { FindUserQuery } from './find-one.query';
import { UserRepository } from '../../repositories/user.repository';
import { UserEntity } from 'src/entities/user.entity';
import { UserService } from '../../services/user.service';

@QueryHandler(FindUserQuery)
export class FindUserService implements IQueryHandler<FindUserQuery> {
  constructor(
    private readonly userService: UserService,
    private readonly userRepository: UserRepository,
  ) {}

  async execute(
    query: FindUserQuery,
  ): Promise<DataResponseBase<Omit<UserEntity, 'password'>>> {
    const user = await this.userRepository.findById(query.id);

    if (!user) {
      throw new NotFoundException(`ไม่พบผู้ใช้ ${query.id} ในระบบ`);
    }

    return new DataResponseBase(user);
  }
}
