import { BaseCommand } from 'src/libs/commands/base.command';
import { IUser } from 'src/libs/decorators/user.decorator';

export class CreateSessionCommand extends BaseCommand {
  readonly courseId: number;
  readonly user: IUser;

  constructor(props: { courseId: number; user: IUser }) {
    super();
    this.courseId = props.courseId;
    this.user = props.user;
  }
}
