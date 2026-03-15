import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { RequestContextModule } from 'nestjs-request-context';
import { APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core';
import { ContextInterceptor } from './libs/application/context/ContextInterceptor';
import { ExceptionInterceptor } from './libs/application/interceptors/exception.interceptor';
import { CamelizeKeysPipe } from './libs/application/pipes/camelize-keys.pipe';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';
import { postgresqlConfig } from './configs';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { ScheduleModule } from '@nestjs/schedule';
import { CourseModule } from './modules/course/course.module';
import { CheckinModule } from './modules/checkin/checkin.module';
import { ReportModule } from './modules/reports/report.module';

const ENV = process.env.NODE_ENV;

const interceptors = [
  {
    provide: APP_INTERCEPTOR,
    useClass: ContextInterceptor,
  },
  {
    provide: APP_INTERCEPTOR,
    useClass: ExceptionInterceptor,
  },
  {
    provide: APP_PIPE,
    useClass: CamelizeKeysPipe,
  },
];

const modules = [
  AuthModule,
  UserModule,
  CourseModule,
  CheckinModule,
  ReportModule,
];

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'frontend', 'dist'),
      exclude: ['/v1/(.*)'],
    }),

    ScheduleModule.forRoot(),
    EventEmitterModule.forRoot(),
    ConfigModule.forRoot({
      envFilePath: !ENV ? '.env' : `.env.${ENV}`,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: postgresqlConfig.host,
      port: postgresqlConfig.port,
      username: postgresqlConfig.username,
      password: postgresqlConfig.password,
      database: postgresqlConfig.name,
      entities: [`${__dirname}/**/*.entity.{js,ts}`],
      synchronize: true,
      namingStrategy: new SnakeNamingStrategy(),
      logger: 'advanced-console',
      logging: 'all',
    }),
    RequestContextModule,
    JwtModule.register({
      global: true,
    }),
    ...modules,
  ],
  controllers: [AppController],
  providers: [AppService, ...interceptors],
})
export class AppModule {}
