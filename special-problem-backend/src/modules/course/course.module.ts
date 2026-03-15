import { forwardRef, Module, Provider } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { AuthModule } from '../auth/auth.module';
import { CourseRepository } from './repositories/course.repository';
import { DeleteCourseHttpController } from './commands/delete/delete-course.http.controller';
import { CourseService } from './services/course.service';
import { CreateCourseHttpController } from './commands/create/create-course.http.controller';
import { UpdateCourseService } from './commands/update/update-course.service';
import { DeleteCourseService } from './commands/delete/delete-course.service';
import { CreateCourseService } from './commands/create/create-course.service';
import { UpdateCourseHttpController } from './commands/update/update-course.http.controller';
import { FindCourseService } from './queries/find-all-course/find-all.service';
import { FindCourseHttpController } from './queries/find-all-course/find-all.http.controller';
import { FindOneCourseService } from './queries/find-one-course/find-one.service';
import { FindOneCourseHttpController } from './queries/find-one-course/find-one.http.controller';
import { CreateSessionService } from './commands/session/create-session.service';
import { CreateSessionHttpController } from './commands/session/create-session.http.controller';
import { GetAttendanceListHttpController } from './queries/get-attendance/get-attendance-list.http.controller';
import { StudentRepository } from '../checkin/repositories/student.repository';
import { UpdateAttendanceService } from './commands/update-attendance/update-attendance.service';
import { UpdateAttendanceHttpController } from './commands/update-attendance/update-attendance.http.controller';
import { GetAttendanceListService } from './queries/get-attendance/get-attendance-list.service';
import { AttendanceRepository } from './repositories/attendance.repository';
import { GetAttendanceService } from './queries/get-attendance-list/get-attendance.service';
import { GetAttendanceHttpController } from './queries/get-attendance-list/get-attendance.http.controller';

const repositories: Provider[] = [
  CourseRepository,
  StudentRepository,
  AttendanceRepository,
];

const commandHandlers: Provider[] = [
  CreateCourseService,
  DeleteCourseService,
  UpdateCourseService,
  CreateSessionService,
  UpdateAttendanceService,
  CourseService,
];
const queryHandlers: Provider[] = [
  FindCourseService,
  FindOneCourseService,
  GetAttendanceListService,
  GetAttendanceService,
];

const httpControllers = [
  CreateCourseHttpController,
  DeleteCourseHttpController,
  UpdateCourseHttpController,
  CreateSessionHttpController,
  UpdateAttendanceHttpController,
  FindCourseHttpController,
  FindOneCourseHttpController,
  GetAttendanceListHttpController,
  GetAttendanceHttpController,
];

@Module({
  imports: [TypeOrmModule, CqrsModule, forwardRef(() => AuthModule)],
  providers: [...commandHandlers, ...queryHandlers, ...repositories],
  controllers: [...httpControllers],
  exports: [CourseService, ...repositories],
})
export class CourseModule {}
