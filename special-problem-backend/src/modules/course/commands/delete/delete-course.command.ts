import { BaseCommand } from 'src/libs/commands/base.command';
import { IUser } from 'src/libs/decorators/user.decorator';

type DeleteCourseProps = {
  id: number;
  user: IUser;
};

export class DeleteCourseCommand extends BaseCommand {
  readonly id: number;
  readonly user: IUser;

  constructor(props: DeleteCourseProps) {
    super(props);
    this.id = props.id;
    this.user = props.user;
  }
}
