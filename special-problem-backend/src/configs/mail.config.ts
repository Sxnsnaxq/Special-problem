import { get } from 'env-var';
import * as dotenv from 'dotenv';

dotenv.config();
export const mailConfig = {
  emailUser: get('MAIL_SECRET_USER').required().asString(),
  userPassword: get('MAIL_SECRET_GOOGLE').required().asString(),
};
