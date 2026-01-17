import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UserRepository } from './user.repository';

interface RegisterUserData {
  email: string;
  password: string;
}

export interface UpdateUserData {
  email?: string;
  username?: string;
  password?: string;
  provider?: 'LOCAL' | 'GOOGLE' | 'FACEBOOK';
  firstName?: string;
  lastName?: string;
  address?: Array<string>;
  gender?: string;
  phone?: string;
  birthDate?: Date;
  avatarUrl?: string;
  roles?: string[];
  status?: string;
}

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async register(data: RegisterUserData) {
    const exists = await this.userRepository.getByEmail(data.email);
    if (exists) {
      throw new ConflictException('Email already exists');
    }

    const passwordHash = await bcrypt.hash(data.password, 10);

    return this.userRepository.create({
      email: data.email,
      passwordHash,
      roles: ['user'],
    });
  }

  async validateCredentials(email: string, password: string) {
    const user = await this.userRepository.getByEmail(email);
    if (!user) {
      throw new UnauthorizedException();
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      throw new UnauthorizedException();
    }

    return user;
  }

  async getUserById(id: string) {
    return this.userRepository.getById(id);
  }

  async getUserByEmail(email: string) {
    return this.userRepository.getByEmail(email);
  }

  async updatePassword(id: string, newPassword: string) {
    const passwordHash = await bcrypt.hash(newPassword, 10);
    return this.userRepository.updatePassword(id, passwordHash);
  }

  async updateRoles(id: string, roles: string[]) {
    return this.userRepository.updateRoles(id, roles);
  }

  async updateUser(id: string, data: UpdateUserData): Promise<string> {
    if (data.password) {
      const passwordHash = await bcrypt.hash(data.password, 10);
      data.password = passwordHash;
    }
    return this.userRepository
      .updateById(id, data)
      .then(() => 'User updated successfully')
      .catch(() => {
        throw new Error('Failed to update user');
      });
  }
  async deleteUser(id: string): Promise<string> {
    return this.userRepository
      .deleteById(id)
      .then(() => 'User deleted successfully')
      .catch(() => {
        throw new Error('Failed to delete user');
      });
  }
}
