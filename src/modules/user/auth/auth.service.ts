import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UserDocument } from '../user.model';
import { LoginDto } from './dto/login.dto';
import { RegisterLocalDto } from './dto/register_local.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(UserDocument.name)
    private readonly UserModel: Model<UserDocument>,
  ) {}
  async login(dto: LoginDto) {}
  logout(): string {
    return 'User logged out';
  }
  async register(dto: RegisterLocalDto) {
    const passwordHash: string = await bcrypt.hash(dto.password, 10);

    const user = new this.UserModel({
      email: dto.email,
      username: dto.username,
      passwordHash,
      firstName: dto.firstName,
      lastName: dto.lastName,
      phone: dto.phone,
      birthDate: dto.birthDate,
      provider: 'LOCAL',
      roles: ['CUSTOMER'],
      status: 'ACTIVE',
    });

    return user.save();
  }
  forgotPassword(): string {
    return 'Password reset link sent';
  }
  resetPassword(): string {
    return 'Password has been reset';
  }
  verifyAccount(): string {
    return 'Account verified';
  }
}
