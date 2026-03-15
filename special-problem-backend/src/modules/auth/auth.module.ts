import { forwardRef, Module, Provider } from '@nestjs/common';
import { UserRepository } from 'src/modules/user/repositories/user.repository';
import { LoginUserHttpController } from './commands/login/login-user.http.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { LoginUserService } from './commands/login/login-user.service';
import { AuthService } from './services/auth.service';
import { UserModule } from '../user/user.module';
import { SetPasswordUserService } from './commands/set-password/set-password.service';
import { SetPasswordUserHttpController } from './commands/set-password/set-password.http.controller';
import { UserTokenRepository } from '../user/repositories/user-token.repository';

const commandHandlers: Provider[] = [LoginUserService, SetPasswordUserService];
const queryHandlers: Provider[] = [AuthService];
const repositories: Provider[] = [UserRepository, UserTokenRepository];
const httpControllers = [
  LoginUserHttpController,
  SetPasswordUserHttpController,
];

@Module({
  imports: [TypeOrmModule, CqrsModule, forwardRef(() => UserModule)],
  providers: [...commandHandlers, ...queryHandlers, ...repositories],
  controllers: [...httpControllers],
  exports: [AuthService],
})
export class AuthModule {}
