export class CreateCheckinCommand {
  constructor(
    public readonly sessionId: string,
    public readonly studentId: number,
  ) {}
}
