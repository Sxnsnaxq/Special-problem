import { BaseCommand } from 'src/libs/commands/base.command';
import { IUser } from 'src/libs/decorators/user.decorator';
import { CreateUserRequestDto } from './create.request.dto';

type CreateUserProps = CreateUserRequestDto & { user: IUser };

export class CreateUserCommand extends BaseCommand {
  readonly firstName: string;
  readonly lastName: string;
  readonly email: string;
  readonly role: CreateUserRequestDto['role'];
  readonly user: IUser;

  constructor(props: CreateUserProps) {
    super(props);
    this.firstName = props.firstName;
    this.lastName = props.lastName;
    this.email = props.email;
    this.role = props.role;
    this.user = props.user;
  }
}
