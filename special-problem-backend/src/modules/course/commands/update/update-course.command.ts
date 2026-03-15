import { BaseCommand } from 'src/libs/commands/base.command';
import { UpdateCourseRequestDto } from './update-course.request.dto';
import { IUser } from 'src/libs/decorators/user.decorator';

type UpdateCourseProps = {
  id: number;
  update: UpdateCourseRequestDto;
  user: IUser;
};

export class UpdateCourseCommand extends BaseCommand {
  readonly id: number;
  readonly update: UpdateCourseRequestDto;
  readonly user: IUser;

  constructor(props: UpdateCourseProps) {
    super(props);
    this.id = props.id;
    this.update = props.update;
    this.user = props.user;
  }
}
