const managementPrefix = 'management';
const publicPrefix = 'public';

const upload = 'upload';
const auth = 'auth';
const user = 'user';
const course = 'course';
const attendence = 'attendence';
const checkin = 'checkin';
const report = 'report';

export const routesV1 = {
  version: 'v1',
  upload: {
    managementRoot: `${managementPrefix}/${upload}`,
    managementTag: `${upload} [${managementPrefix}]`,
    publicRoot: `${publicPrefix}/${upload}`,
    publicTag: `${upload} [${publicPrefix}]`,
  },
  auth: {
    managementRoot: `${managementPrefix}/${auth}`,
    managementTag: `${auth} [${managementPrefix}]`,
  },
  user: {
    managementRoot: `${managementPrefix}/${user}`,
    managementTag: `${user} [${managementPrefix}]`,
    publicRoot: `${publicPrefix}/${user}`,
    publicTag: `${user} [${publicPrefix}]`,
  },
  course: {
    managementRoot: `${managementPrefix}/${course}`,
    managementTag: `${course} [${managementPrefix}]`,
    publicRoot: `${publicPrefix}/${course}`,
    publicTag: `${course} [${publicPrefix}]`,
    session: `${managementPrefix}/${course}/:id/session`,
    refreshSession: `${managementPrefix}/${course}/:id/session/refresh`,
  },
  attendence: {
    managementRoot: `${managementPrefix}/${attendence}`,
    managementTag: `${attendence} [${managementPrefix}]`,
    publicRoot: `${publicPrefix}/${attendence}`,
    publicTag: `${attendence} [${publicPrefix}]`,
  },
  checkin: {
    publicTag: `${checkin} [${publicPrefix}]`,
    publicRoot: `${publicPrefix}/${checkin}`,
    findOne: `${publicPrefix}/${checkin}/:sessionId`,
  },
  report: {
    managementRoot: `${managementPrefix}/${report}`,
    managementTag: `${report} [${managementPrefix}]`,
    publicRoot: `${publicPrefix}/${report}`,
    publicTag: `${report} [${publicPrefix}]`,
  },
};
