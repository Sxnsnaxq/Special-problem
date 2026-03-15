import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

import { RepositoryBase } from 'src/libs/db/sql-repository.base';
import { UserTokenEntity } from 'src/entities/user-token.entity';

@Injectable()
export class UserTokenRepository extends RepositoryBase<UserTokenEntity> {
  constructor(@InjectDataSource() dataSource: DataSource) {
    super(dataSource.getRepository(UserTokenEntity));
  }
}
