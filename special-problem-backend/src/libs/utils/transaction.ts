import { InternalServerErrorException } from '@nestjs/common';
import { QueryRunner } from 'typeorm';

export const RunTransaction = async (
  queryRunner: QueryRunner,
  // eslint-disable-next-line @typescript-eslint/ban-types
  activity: Function,
) => {
  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    const result = await activity(queryRunner);

    await queryRunner.commitTransaction();

    return result;
  } catch (err) {
    await queryRunner.rollbackTransaction();
    throw new InternalServerErrorException(err);
  } finally {
    await queryRunner.release();
  }
};
