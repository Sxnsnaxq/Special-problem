import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { LoginUserCommand } from './login-user.command';
import { UserRepository } from 'src/modules/user/repositories/user.repository';
import { UserTokenRepository } from 'src/modules/user/repositories/user-token.repository';
import { UnauthorizedException, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { AuthService } from '../../services/auth.service';
import { UserEntity } from 'src/entities/user.entity';
import { DataResponseBase } from 'src/libs/api/data.response.base';

type JwtOut = { accessToken: string; expireIn: number };

@CommandHandler(LoginUserCommand)
export class LoginUserService implements ICommandHandler<LoginUserCommand> {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly userTokenRepository: UserTokenRepository,
    private readonly authService: AuthService,
  ) {}

  async execute(
    command: LoginUserCommand,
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

    const ok = await bcrypt.compare(command.password, user.password);
    if (!ok) throw new UnauthorizedException('รหัสผ่านไม่ถูกต้อง');

    const { password: _omit, ...safeUser } = user;
    void _omit;

    const token = this.authService.signToken(safeUser);

    await this.userTokenRepository
      .qb('t')
      .insert()
      .values({
        user: { id: user.id },
        token: token.accessToken,
        expireDate: new Date(Date.now() + token.expireIn * 1000),
        isUsed: false,
      })
      .execute();

    return new DataResponseBase({ user: safeUser, token });
  }
}
