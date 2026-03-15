import { get } from 'env-var';
import * as dotenv from 'dotenv';

dotenv.config();
export const jwtConfig = {
  secretAdmin: get('JWT_SECRET_ADMIN').required().asString(),
  secretManagement: get('JWT_SECRET_MANAGEMENT').required().asString(),
  secretPreAuthManagement: get('JWT_SECRET_PRE_AUTH_MANAGEMENT')
    .required()
    .asString(),
  secretClient: get('JWT_SECRET_CLIENT').required().asString(),
  secretClientId: get('JWT_SECRET_CLIENT_ID').required().asString(),
  adminExpiresIn: '1D',
  managementExpiresIn: '1D',
  clientExpiresIn: '1D',
  preAuthExpiresIn: '1D',
};
