import { Injectable } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { RefreshTokenService } from './refreshtoken/refreshtoken.service';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { RegisterLocalDto } from './dto/register_local.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly refreshTokenService: RefreshTokenService,
    private readonly jwtService: JwtService,
  ) {}
  async login(dto: LoginDto) {
    const user = await this.userService.validateCredentials(
      dto.email,
      dto.password,
    );

    const payload = {
      sub: user._id,
      email: user.email,
      roles: user.roles,
    };

    const accessToken = this.jwtService.sign(payload);
    const refreshToken = await this.refreshTokenService.create(
      user._id.toString(),
    );

    return {
      accessToken,
      refreshToken,
    };
  }
  logout(): string {
    return 'User logged out';
  }
  async register(dto: RegisterLocalDto) {
    const user = await this.userService.register(dto);
    return user;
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
