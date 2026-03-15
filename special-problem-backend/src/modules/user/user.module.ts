import { forwardRef, Module, Provider } from '@nestjs/common';
import { UserRepository } from './repositories/user.repository';
import { CreateUserService } from './commands/create/create.service';
import { DeleteUserService } from './commands/delete/delete.service';
import { CreateUserHttpController } from './commands/create/create.http.controller';
import { DeleteUserHttpController } from './commands/delete/delete.http.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { AuthModule } from '../auth/auth.module';
import { UserService } from './services/user.service';
import { UpdateUserService } from './commands/update/update.service';
import { UpdateUserHttpController } from './commands/update/update.http.controller';
import { FindUserService } from './queries/find-one-user/find-one.service';
import { FindUserHttpController } from './queries/find-one-user/find-one.http.controller';
import { FindUserProfileService } from './queries/find-profile-user/find-profile.service';
import { FindUserProfileHttpController } from './queries/find-profile-user/find-profile.http.controller';
import { UpdateUserProfileService } from './commands/update-profile/update-profile.service';
import { UpdateUserProfileHttpController } from './commands/update-profile/update-profile.http.controller';

const repositories: Provider[] = [UserRepository];
const commandHandlers: Provider[] = [
  CreateUserService,
  DeleteUserService,
  UpdateUserService,
  UpdateUserProfileService,
  UserService,
];
const QueryHandlers: Provider[] = [FindUserService, FindUserProfileService];
const httpControllers = [
  CreateUserHttpController,
  DeleteUserHttpController,
  UpdateUserHttpController,
  UpdateUserProfileHttpController,
  FindUserHttpController,
  FindUserProfileHttpController,
];

@Module({
  imports: [TypeOrmModule, CqrsModule, forwardRef(() => AuthModule)],
  providers: [...commandHandlers, ...repositories, ...QueryHandlers],
  controllers: [...httpControllers],
  exports: [UserService],
})
export class UserModule {}
