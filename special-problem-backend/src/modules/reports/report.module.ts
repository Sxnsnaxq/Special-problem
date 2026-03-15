import { forwardRef, Module, Provider } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { AuthModule } from '../auth/auth.module';
import { AttendanceRepository } from '../course/repositories/attendance.repository';
import { FindPersonalStatService } from './queries/find/teacher/find-personal/find-personal.service';
import { FindStatPerDateTeacherService } from './queries/find/teacher/find-stat-per-date/find-stat-per-date/find-stat-per-date.service';
import { FindTotalService } from './queries/find/admin/find-stat-total/find-stat-total.service';
import { FindPersonalStatHttpController } from './queries/find/teacher/find-personal/find-personal.http.controller';
import { FindStatPerDateTeacherHttpController } from './queries/find/teacher/find-stat-per-date/find-stat-per-date/find-stat-per-date.http.controller';
import { FindStatTotalAdminHttpController } from './queries/find/admin/find-stat-total/find-stat-total.http.controller';
import { FindPersonalStatAdminService } from './queries/find/admin/find-personal-admin/find-personal.service';
import { FindPersonalStatAdminHttpController } from './queries/find/admin/find-personal-admin/find-personal.http.controller';

const repositories: Provider[] = [AttendanceRepository];

const commandHandlers: Provider[] = [];
const queryHandlers: Provider[] = [
  FindPersonalStatService,
  FindStatPerDateTeacherService,
  FindPersonalStatAdminService,
  FindTotalService,
];

const httpControllers = [
  FindPersonalStatHttpController,
  FindStatPerDateTeacherHttpController,
  FindStatTotalAdminHttpController,
  FindPersonalStatAdminHttpController,
];

@Module({
  imports: [TypeOrmModule, CqrsModule, forwardRef(() => AuthModule)],
  providers: [...commandHandlers, ...queryHandlers, ...repositories],
  controllers: [...httpControllers],
  exports: [...repositories],
})
export class ReportModule {}
