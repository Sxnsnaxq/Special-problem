export class SetPasswordUserCommand {
  readonly email: string;
  readonly password: string;
  readonly confirmPassword: string;
  readonly token?: string;

  constructor(props: SetPasswordUserCommand) {
    this.email = props?.email;
    this.password = props?.password;
    this.confirmPassword = props?.confirmPassword;
    this.token = props?.token;
  }
}
