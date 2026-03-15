export class FindStatPerDateTeacherQuery {
  constructor(
    public readonly params: {
      courseId: number;
      date: string;
    },
  ) {}
}
