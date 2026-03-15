import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import dayjs from 'src/libs/utils/dayjs.util';
import { jwtConfig } from 'src/configs/jwt.config';
import { UserEntity } from 'src/entities/user.entity';
import { SignedToken } from '../interfaces/signed-token.interface';

export type SafeUser = Omit<UserEntity, 'password'>;

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  public signToken(user: SafeUser): SignedToken {
    const payload = {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      activeStatus: user.activeStatus,
    };

    const token = this.jwtService.sign(payload, {
      expiresIn: jwtConfig.managementExpiresIn,
      secret: jwtConfig.secretManagement,
    });

    type DecodedJwt = { exp: number; iat?: number; [key: string]: unknown };
    const decoded = this.jwtService.decode(token) as DecodedJwt | null;

    if (!decoded || typeof decoded.exp !== 'number') {
      throw new Error('Invalid JWT: exp not found');
    }

    return {
      accessToken: token,
      expireIn: dayjs(decoded.exp * 1000).valueOf(),
    };
  }
}
