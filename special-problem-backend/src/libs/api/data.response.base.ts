export class DataResponseBase<T> {
  data: T | null;

  constructor(props?: T | null) {
    this.data = props ?? null;
  }
}
