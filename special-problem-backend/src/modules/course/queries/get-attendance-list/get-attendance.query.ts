export class GetAttendanceQuery {
  constructor(
    public readonly courseId: number,
    public readonly date: string,
  ) {}
}
