import { BaseCommand } from 'src/libs/commands/base.command';
import { UpdateUserRequestDto } from './update.request.dto';
import { IUser } from 'src/libs/decorators/user.decorator';

type UpdateUserProps = {
  id: number;
  update: UpdateUserRequestDto;
  user: IUser;
};

export class UpdateUserCommand extends BaseCommand {
  readonly id: number;
  readonly update: UpdateUserRequestDto;
  readonly user: IUser;

  constructor(props: UpdateUserProps) {
    super(props);
    this.id = props.id;
    this.update = props.update;
    this.user = props.user;
  }
}
