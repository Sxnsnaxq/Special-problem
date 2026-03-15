export type PaginatedQueryParams = {
  readonly limit?: number;
  readonly page?: number;
};

export interface PaginatedProps<T> {
  data?: readonly T[];
  count?: number;
  limit?: number;
  page?: number;
}

export class Paginated<T> {
  readonly count: number;
  readonly limit: number;
  readonly page: number;
  readonly totalPage: number;
  readonly data: readonly T[];

  constructor(props: PaginatedProps<T> = {}) {
    this.data = props.data ?? [];
    this.count = Number(props.count ?? 0);
    this.limit = Number(props.limit ?? 10);
    this.page = Number(props.page ?? 1);
    this.totalPage = Math.ceil(this.count / this.limit);
  }
}
