import * as dayjs from 'dayjs';
import * as isbetween from 'dayjs/plugin/isBetween';
import * as utc from 'dayjs/plugin/utc';
import * as timezone from 'dayjs/plugin/timezone';
import * as buddhistEra from 'dayjs/plugin/buddhistEra';
import * as customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(isbetween);
dayjs.extend(buddhistEra);
dayjs.extend(customParseFormat);

dayjs.tz.setDefault('Asia/Bangkok');

export default dayjs;
