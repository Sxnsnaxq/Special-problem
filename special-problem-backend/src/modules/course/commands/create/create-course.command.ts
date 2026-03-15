import { BaseCommand } from 'src/libs/commands/base.command';
import { IUser } from 'src/libs/decorators/user.decorator';
import { CreateCourseRequestDto } from './create-course.request.dto';

type CreateCourseProps = CreateCourseRequestDto & { user: IUser };

export class CreateCourseCommand extends BaseCommand {
  readonly courseCode: string;
  readonly name: string;
  readonly section: string;
  readonly year: string;
  readonly user: IUser;
  readonly googleSheetClassId?: string;

  constructor(props: CreateCourseProps) {
    super(props);
    this.courseCode = props.courseCode;
    this.name = props.name;
    this.section = props.section;
    this.year = props.year;
    this.user = props.user;
    this.googleSheetClassId = props.googleSheetClassId;
  }
}
