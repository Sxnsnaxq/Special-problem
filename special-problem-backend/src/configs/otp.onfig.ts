import { get } from 'env-var';
import * as dotenv from 'dotenv';

dotenv.config();
export const otpConfig = {
  endpoint: get('SMS_ENDPOINT').required().asString(),
  sender: get('SMS_SENDER').required().asString(),
  key: get('SMS_KEY').required().asString(),
  secret: get('SMS_SECRET').required().asString(),
};
