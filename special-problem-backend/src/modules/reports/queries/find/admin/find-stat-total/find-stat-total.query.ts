export class FindStatTotalQuery {
  constructor(
    public readonly params: {
      courseId: number;
      startDate?: string;
      endDate?: string;
    },
  ) {}
}
