import {
  Repository,
  FindOptionsWhere,
  FindOptionsRelations,
  FindManyOptions,
  FindOptionsOrder,
  SelectQueryBuilder,
  DeepPartial,
  UpdateResult,
  DeleteResult,
} from 'typeorm';
import type { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';

export abstract class RepositoryBase<T extends object> {
  constructor(protected readonly repo: Repository<T>) {}

  create(data: DeepPartial<T>): T {
    return this.repo.create(data);
  }
  createMany(data: DeepPartial<T>[]): T[] {
    return this.repo.create(data);
  }

  save(entity: DeepPartial<T> | T): Promise<T> {
    return this.repo.save(entity as any) as Promise<T>;
  }
  saveMany(entities: Array<DeepPartial<T> | T>): Promise<T[]> {
    return this.repo.save(entities as any) as Promise<T[]>;
  }

  update(
    where: FindOptionsWhere<T>,
    partial: QueryDeepPartialEntity<T>,
  ): Promise<UpdateResult> {
    return this.repo.update(where, partial);
  }
  delete(where: FindOptionsWhere<T>): Promise<DeleteResult> {
    return this.repo.delete(where);
  }

  findById(
    id: number | string,
    relations?: FindOptionsRelations<T>,
  ): Promise<T | null> {
    return this.repo.findOne({
      where: { id } as unknown as FindOptionsWhere<T>,
      relations,
    });
  }

  findOne(
    where: FindOptionsWhere<T>,
    relations?: FindOptionsRelations<T>,
  ): Promise<T | null> {
    return this.repo.findOne({ where, relations });
  }

  find(options?: FindManyOptions<T>): Promise<T[]> {
    return this.repo.find(options);
  }

  findMany(options?: FindManyOptions<T>): Promise<T[]> {
    return this.repo.find(options);
  }

  async findPaginate(
    where: FindOptionsWhere<T> | FindOptionsWhere<T>[] = {},
    page = 1,
    limit = 10,
    relations?: FindOptionsRelations<T>,
    order?: FindOptionsOrder<T>,
  ): Promise<{ data: T[]; count: number; page: number; limit: number }> {
    const take = Math.max(1, limit);
    const skip = Math.max(0, (page - 1) * take);

    const [data, count] = await this.repo.findAndCount({
      where,
      relations,
      order,
      take,
      skip,
    });

    return { data, count, page, limit: take };
  }

  count(where?: FindOptionsWhere<T>): Promise<number> {
    return this.repo.count({ where });
  }

  exists(where: FindOptionsWhere<T>): Promise<boolean> {
    return this.repo.exist({ where });
  }

  qb(alias: string): SelectQueryBuilder<T> {
    return this.repo.createQueryBuilder(alias);
  }
}
