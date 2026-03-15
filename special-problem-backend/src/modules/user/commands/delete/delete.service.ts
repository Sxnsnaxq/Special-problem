import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { DeleteUserCommand } from './delete.command';
import { UserRepository } from '../../repositories/user.repository';
import { StatusEnum } from 'src/libs/enums/status.enum';
import { DataResponseBase } from 'src/libs/api/data.response.base';
import { BadRequestException } from '@nestjs/common';

@CommandHandler(DeleteUserCommand)
export class DeleteUserService implements ICommandHandler<DeleteUserCommand> {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(
    command: DeleteUserCommand,
  ): Promise<DataResponseBase<boolean>> {
    const user = await this.userRepository.findOne({
      id: command.id,
      status: StatusEnum.ACTIVE,
    });

    if (!user) {
      throw new BadRequestException(
        `ไม่พบผู้ใช้ ${command.id} หรือถูกลบไปแล้ว`,
      );
    }

    await this.userRepository.delete({ id: command.id });

    return new DataResponseBase(true);
  }
}
