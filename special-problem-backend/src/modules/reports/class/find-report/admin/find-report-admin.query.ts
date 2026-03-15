import { AttendanceStatusEnum } from 'src/libs/enums/attendence.enum';

export class FindReportAdminQuery {
  readonly status?: AttendanceStatusEnum;
  readonly startDate?: Date;
  readonly endDate?: Date;

  constructor(props: Partial<FindReportAdminQuery> = {}) {
    this.status = props?.status;
    this.startDate = props?.startDate;
    this.endDate = props?.endDate;
  }
}
