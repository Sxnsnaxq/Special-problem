import { BaseCommand } from 'src/libs/commands/base.command';
import { UpdateUserProfileRequestDto } from './update-profile.request.dto';
import { IUser } from 'src/libs/decorators/user.decorator';

type UpdateUserProfileProps = {
  update: UpdateUserProfileRequestDto;
  user: IUser;
};

export class UpdateUserProfileCommand extends BaseCommand {
  readonly update: UpdateUserProfileRequestDto;
  readonly user: IUser;

  constructor(props: UpdateUserProfileProps) {
    super(props);
    this.update = props.update;
    this.user = props.user;
  }
}
