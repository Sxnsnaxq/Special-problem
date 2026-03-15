import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { BadRequestException } from '@nestjs/common';
import { CreateUserCommand } from './create.command';
import { UserRepository } from '../../repositories/user.repository';
import { UserService } from '../../services/user.service';
import { DataResponseBase } from 'src/libs/api/data.response.base';
import { prefixIdNo } from 'src/libs/constants/id-no-prefix.constant';
import { UserEntity } from 'src/entities/user.entity';
import { DeepPartial } from 'typeorm';
import { generateRunningNumber } from 'src/libs/utils/generate-running-number.util';

@CommandHandler(CreateUserCommand)
export class CreateUserService implements ICommandHandler<CreateUserCommand> {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly userService: UserService,
  ) {}

  async execute(command: CreateUserCommand) {
    const existed = await this.userRepository.findOne({ email: command.email });
    if (existed) {
      throw new BadRequestException(
        `ผู้ใช้อีเมล "${command.email}" มีอยู่ในระบบแล้ว`,
      );
    }

    const last = await this.userRepository
      .qb('u')
      .select('u.idNo', 'idNo')
      .orderBy('u.idNo', 'DESC')
      .limit(1)
      .getRawOne<{ idNo?: string | number }>();

    const lastIdNo = last?.idNo;
    const idNo = generateRunningNumber(prefixIdNo.user, String(lastIdNo ?? ''));

    const payload: DeepPartial<UserEntity> = {
      idNo,
      fullName: `${command.firstName} ${command.lastName}`,
      firstName: command.firstName,
      lastName: command.lastName,
      email: command.email,
      ...(command.userCreate ?? {}),
    };

    const created = await this.userRepository.save(payload);
    const result = await this.userService.findUser(created.id);

    return new DataResponseBase(result);
  }
}
