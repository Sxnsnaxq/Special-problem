import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { AttendanceEntity } from 'src/entities/attendence.entity';
import { RepositoryBase } from 'src/libs/db/sql-repository.base';

@Injectable()
export class AttendanceRepository extends RepositoryBase<AttendanceEntity> {
  constructor(@InjectDataSource() dataSource: DataSource) {
    super(dataSource.getRepository(AttendanceEntity));
  }
}
