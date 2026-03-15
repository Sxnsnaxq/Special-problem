import {
  Between,
  MoreThanOrEqual,
  LessThanOrEqual,
  FindOperator,
} from 'typeorm';

export function betweenDates(
  start?: string | Date | null,
  end?: string | Date | null,
): FindOperator<Date> | undefined {
  const s = start ? new Date(start) : undefined;
  const e = end ? new Date(end) : undefined;

  if (s && e) return Between(s, e);
  if (s) return MoreThanOrEqual(s);
  if (e) return LessThanOrEqual(e);
  return undefined;
}
