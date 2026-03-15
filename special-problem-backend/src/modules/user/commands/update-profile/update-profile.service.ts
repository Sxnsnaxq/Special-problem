import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdateUserProfileCommand } from './update-profile.command';
import { UserRepository } from '../../repositories/user.repository';
import { UserService } from '../../services/user.service';
import { DataResponseBase } from 'src/libs/api/data.response.base';
import { NotFoundException } from '@nestjs/common';
import { UserEntity } from 'src/entities/user.entity';

@CommandHandler(UpdateUserProfileCommand)
export class UpdateUserProfileService
  implements
    ICommandHandler<
      UpdateUserProfileCommand,
      DataResponseBase<Omit<UserEntity, 'password'>>
    >
{
  constructor(
    private readonly userRepository: UserRepository,
    private readonly userService: UserService,
  ) {}

  async execute(
    command: UpdateUserProfileCommand,
  ): Promise<DataResponseBase<Omit<UserEntity, 'password'>>> {
    const current = await this.userRepository.findById(command.user.id);
    if (!current) throw new NotFoundException('ไม่พบผู้ใช้');

    const firstName = command.update.firstName ?? current.firstName;
    const lastName = command.update.lastName ?? current.lastName;
    const email = command.update.email ?? current.email;
    const fullName = `${firstName} ${lastName}`;

    await this.userRepository.update(
      { id: current.id },
      {
        firstName,
        lastName,
        email,
        fullName,
        ...(command.userUpdate ?? {}),
      },
    );

    const result = await this.userService.findUser(current.id);
    return new DataResponseBase(result);
  }
}
