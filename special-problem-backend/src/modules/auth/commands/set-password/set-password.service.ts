import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { SetPasswordUserCommand } from './set-password.command';
import { UserRepository } from 'src/modules/user/repositories/user.repository';
import { UserTokenRepository } from 'src/modules/user/repositories/user-token.repository';
import { AuthService } from '../../services/auth.service';
import { UserService } from 'src/modules/user/services/user.service';
import { NotFoundException, BadRequestException } from '@nestjs/common';
import { DataResponseBase } from 'src/libs/api/data.response.base';
import * as bcrypt from 'bcryptjs';
import dayjs from 'src/libs/utils/dayjs.util';
import { UserEntity } from 'src/entities/user.entity';
import { PasswordEnum } from 'src/libs/enums/password.enum';

type JwtOut = { accessToken: string; expireIn: number };

@CommandHandler(SetPasswordUserCommand)
export class SetPasswordUserService
  implements
    ICommandHandler<
      SetPasswordUserCommand,
      DataResponseBase<{ user: Omit<UserEntity, 'password'>; token: JwtOut }>
    >
{
  constructor(
    private readonly userRepository: UserRepository,
    private readonly userTokenRepository: UserTokenRepository,
    private readonly authService: AuthService,
    private readonly userService: UserService,
  ) {}

  async execute(
    command: SetPasswordUserCommand,
  ): Promise<
    DataResponseBase<{ user: Omit<UserEntity, 'password'>; token: JwtOut }>
  > {
    const email = command.email.trim().toLowerCase();

    const user = await this.userRepository
      .qb('u')
      .addSelect('u.password')
      .where('LOWER(u.email) = :email', { email })
      .getOne();

    if (!user)
      throw new NotFoundException(`ไม่พบผู้ใช้อีเมล ${command.email} ในระบบ`);

    if (user.activeStatus === PasswordEnum.WAIT_PASSWORD) {
      return this.setNewPassword(
        user,
        command.password,
        command.confirmPassword,
      );
    }

    if (!command.token)
      throw new BadRequestException('ต้องการโทเค็นสำหรับผู้ใช้ที่');

    const userToken = await this.userTokenRepository
      .qb('t')
      .where('t.token = :token', { token: command.token })
      .getOne();

    if (!userToken)
      throw new BadRequestException('โทเค็นหมดอายุหรือไม่ถูกต้อง');
    if (dayjs().isAfter(userToken.expireDate))
      throw new BadRequestException('โทเค็นหมดอายุ');
    if (userToken.isUsed)
      throw new BadRequestException('โทเค็นนี้ถูกใช้งานแล้ว');

    return this.setNewPassword(user, command.password, command.confirmPassword);
  }

  private async setNewPassword(
    user: UserEntity,
    password: string,
    confirmPassword: string,
  ): Promise<
    DataResponseBase<{ user: Omit<UserEntity, 'password'>; token: JwtOut }>
  > {
    if (password !== confirmPassword)
      throw new BadRequestException('รหัสผ่านไม่ตรงกัน');

    const hashedPassword = await bcrypt.hash(password, 10);
    await this.userRepository
      .qb('u')
      .update()
      .set({ password: hashedPassword, activeStatus: PasswordEnum.ACTIVE })
      .where('id = :id', { id: user.id })
      .execute();

    const updatedUser = await this.userRepository
      .qb('u')
      .where('u.id = :id', { id: user.id })
      .getOne();
    if (!updatedUser)
      throw new NotFoundException('เกิดข้อผิดพลาดขณะอัปเดตผู้ใช้');

    const { password: _omit, ...safeUser } = updatedUser;
    void _omit;

    const token = this.authService.signToken(safeUser);

    const userTokenEntity = this.userTokenRepository.create({
      user: updatedUser,
      token: token.accessToken,
      expireDate: new Date(Date.now() + token.expireIn * 1000),
      isUsed: false,
    });
    await this.userTokenRepository.save(userTokenEntity);

    return new DataResponseBase({ user: safeUser, token });
  }
}
