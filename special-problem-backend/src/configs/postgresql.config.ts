import { get } from 'env-var';
import * as dotenv from 'dotenv';

dotenv.config();
export const postgresqlConfig = {
  host: get('DB_HOST').required().asString(),
  username: get('DB_USERNAME').required().asString(),
  password: get('DB_PASSWORD').required().asString(),
  name: get('DB_NAME').required().asString(),
  port: get('DB_PORT').required().asInt(),
};
