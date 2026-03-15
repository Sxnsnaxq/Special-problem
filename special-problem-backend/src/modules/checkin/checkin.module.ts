import { forwardRef, Module, Provider } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { AuthModule } from '../auth/auth.module';
import { FindOneCheckinHttpController } from './queries/get-checkin.http.controller';
import { CreateCheckinService } from './commands/checkin.service';
import { FindOneCheckinService } from './queries/get-checkin.service';
import { StudentRepository } from './repositories/student.repository';
import { CourseModule } from '../course/course.module';
import { LoginCheckinHttpController } from './commands/checkin.http.controller';

const httpControllers = [
  FindOneCheckinHttpController,
  LoginCheckinHttpController,
];

const commandHandlers = [CreateCheckinService];
const queryHandlers = [FindOneCheckinService];

const repositories: Provider[] = [StudentRepository];

@Module({
  imports: [
    TypeOrmModule,
    CqrsModule,
    forwardRef(() => AuthModule),
    CourseModule,
  ],
  controllers: [...httpControllers],
  providers: [...commandHandlers, ...queryHandlers, ...repositories],
})
export class CheckinModule {}
