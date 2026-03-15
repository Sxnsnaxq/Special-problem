import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { StudentEntity } from 'src/entities/student.entity';
import { RepositoryBase } from 'src/libs/db/sql-repository.base';

@Injectable()
export class StudentRepository extends RepositoryBase<StudentEntity> {
  constructor(@InjectDataSource() dataSource: DataSource) {
    super(dataSource.getRepository(StudentEntity));
  }
}
