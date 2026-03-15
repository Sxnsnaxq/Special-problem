import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { UserEntity } from 'src/entities/user.entity';
import { RepositoryBase } from 'src/libs/db/sql-repository.base';

@Injectable()
export class UserRepository extends RepositoryBase<UserEntity> {
  constructor(@InjectDataSource() dataSource: DataSource) {
    super(dataSource.getRepository(UserEntity));
  }
}
