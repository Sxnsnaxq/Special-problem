import { ApiProperty } from '@nestjs/swagger';
import { AttendanceEntity } from 'src/entities/attendence.entity';

class SubmitCheckinSuccessData extends AttendanceEntity {}

export class SubmitCheckinSuccessResponse {
  @ApiProperty({ type: () => SubmitCheckinSuccessData })
  readonly data: SubmitCheckinSuccessData;

  constructor(props: { data: SubmitCheckinSuccessData }) {
    this.data = props.data;
  }
}
