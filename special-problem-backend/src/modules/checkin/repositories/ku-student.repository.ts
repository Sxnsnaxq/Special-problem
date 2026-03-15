import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { KuStudentEntity } from 'src/entities/ku.entity';

@Injectable()
export class KuStudentRepository {
  constructor(private dataSource: DataSource) {}

  async findByStudentCode(studentCode: string) {
    return this.dataSource.getRepository(KuStudentEntity).findOne({
      where: { studentCode },
    });
  }
}
