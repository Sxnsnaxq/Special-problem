import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdateUserCommand } from './update.command';
import { UserRepository } from '../../repositories/user.repository';
import { UserService } from '../../services/user.service';
import { BadRequestException } from '@nestjs/common';
import { DataResponseBase } from 'src/libs/api/data.response.base';
import { UserEntity } from 'src/entities/user.entity';
import { DeepPartial, FindOptionsWhere } from 'typeorm';

@CommandHandler(UpdateUserCommand)
export class UpdateUserService
  implements
    ICommandHandler<
      UpdateUserCommand,
      DataResponseBase<Omit<UserEntity, 'password'>>
    >
{
  constructor(
    private readonly userRepository: UserRepository,
    private readonly userService: UserService,
  ) {}

  async execute(
    command: UpdateUserCommand,
  ): Promise<DataResponseBase<Omit<UserEntity, 'password'>>> {
    const current = await this.userRepository.findById(command.id);
    if (!current) {
      throw new BadRequestException(`ไม่พบผู้ใช้ ${command.id} ในระบบ`);
    }

    const firstName = command.update.firstName ?? current.firstName;
    const lastName = command.update.lastName ?? current.lastName;
    const email = command.update.email ?? current.email;
    const role = command.update.role ?? current.role;
    const fullName = `${firstName} ${lastName}`;

    await this.userRepository.update(
      { id: current.id } as FindOptionsWhere<UserEntity>,
      {
        firstName,
        lastName,
        email,
        role,
        fullName,
        ...(command.userUpdate ?? {}),
      } as DeepPartial<UserEntity>,
    );

    const safe = await this.userService.findUser(current.id);
    return new DataResponseBase(safe);
  }
}
