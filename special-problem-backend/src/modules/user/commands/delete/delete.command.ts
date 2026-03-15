import { BaseCommand } from 'src/libs/commands/base.command';
import { IUser } from 'src/libs/decorators/user.decorator';

type DeleteUserProps = { id: number; user: IUser };

export class DeleteUserCommand extends BaseCommand {
  readonly id: number;
  readonly user: IUser;
  constructor(props: DeleteUserProps) {
    super(props);
    this.id = props.id;
    this.user = props.user;
  }
}
