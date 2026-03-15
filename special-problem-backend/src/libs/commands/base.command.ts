import {
  IUser,
  IUserApprove,
  IUserCreate,
  IUserDelete,
  IUserUpdate,
} from 'src/libs/decorators/user.decorator';
import { UserRoleEnum } from 'src/libs/enums/user-role.enum';

type BaseProps = { user?: IUser };

export class BaseCommand {
  readonly user?: IUser;
  readonly userCreate: IUserCreate;
  readonly userUpdate: IUserUpdate;
  readonly userDelete: IUserDelete;
  readonly userApprove: IUserApprove;
  readonly systemCreate: IUserCreate;
  readonly systemUpdate: IUserUpdate;

  private readonly system: IUser = {
    id: 0,
    fullName: 'system',
    email: 'system@local',
    role: UserRoleEnum.ADMIN,
  };

  constructor(props: BaseProps = {}) {
    this.user = props.user;

    const actor: IUser = this.user ?? this.system;
    const now = new Date().toISOString();

    this.userCreate = {
      createdBy: actor,
      updatedBy: actor,
      updatedAt: now,
    };

    this.userUpdate = {
      updatedBy: actor,
      updatedAt: now,
    };

    this.userDelete = {
      deletedBy: actor,
      deletedAt: now,
    };

    this.userApprove = {
      approvedBy: actor,
      approvedAt: now,
    };

    this.systemCreate = {
      createdBy: this.system,
      updatedBy: this.system,
      updatedAt: now,
    };

    this.systemUpdate = {
      updatedBy: this.system,
      updatedAt: now,
    };
  }
}
