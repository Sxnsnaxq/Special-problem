import { BaseCommand } from 'src/libs/commands/base.command';
import { UpdateAttendanceRequestDto } from './update-attendance.request.dto';

export class UpdateAttendanceCommand extends BaseCommand {
  constructor(public readonly props: UpdateAttendanceRequestDto) {
    super();
  }
}
