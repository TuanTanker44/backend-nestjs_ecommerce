import { Injectable, ForbiddenException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { RefreshTokenService } from './refresh_token/refresh_token.service';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { ResetTokenService } from './reset_token/reset_token.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly refreshTokenService: RefreshTokenService,
    private readonly resetTokenService: ResetTokenService,
    private readonly jwtService: JwtService,
  ) {}
  async login(dto: LoginDto) {
    const user = await this.userService.validateCredentials(
      dto.email,
      dto.password,
    );

    if (user.status !== 'ACTIVE') {
      throw new ForbiddenException(
        `User with email ${user.email} is not available`,
      );
    }

    const payload = {
      userId: user.id,
      email: user.email,
      status: user.status,
      roles: user.roles,
      tokenVersion: user.tokenVersion,
    };

    const accessToken = this.jwtService.sign(payload);
    const refreshToken = await this.refreshTokenService.generate(user.id);

    const authResponse = {
      user: user,
      accessToken: accessToken,
      refreshToken: refreshToken,
    };

    return authResponse;
  }
  logout(): string {
    return 'User logged out';
  }
  async register(dto: RegisterDto) {
    const user = await this.userService.register(dto);
    return user;
  }
  async forgotPassword(email: string) {
    const user = await this.userService.getUserByEmail(email);
    if (!user) {
      return;
    }
    return {
      message: 'If the email exists, a password reset link has been sent.',
    };
  }
  async resetPassword(data: {
    userId: string;
    token: string;
    password: string;
  }) {
    const updatedUser = await this.userService.updatePasswordByReset(
      data.userId,
      data.token,
      data.password,
    );
    if (!updatedUser) {
      return false;
    }
    return true;
  }
  verifyAccount(): string {
    return 'Account verified';
  }
}
