import { Injectable, NotFoundException } from '@nestjs/common';
import { UserRepository } from '../repositories/user.repository';
import { UserEntity } from 'src/entities/user.entity';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  public async findUser(id: number): Promise<Omit<UserEntity, 'password'>> {
    const user = await this.userRepository.findById(id);
    if (!user) throw new NotFoundException(`ไม่พบผู้ใช้ ${id} ในระบบ`);

    const { password: _omit, ...safe } = user;
    void _omit;
    return safe;
  }
}
