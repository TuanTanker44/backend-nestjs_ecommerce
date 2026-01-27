import { Injectable, UnauthorizedException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { RefreshTokenRepository } from './repository/refreshtoken.repository';

@Injectable()
export class RefreshTokenService {
  constructor(
    private readonly refreshTokenRepository: RefreshTokenRepository,
  ) {}
  // Tạo một refresh token mới
  async create(userId: string): Promise<string> {
    const token = randomUUID();

    await this.refreshTokenRepository.create({
      userId,
      token,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return token;
  }

  // Kiểm tra tính hợp lệ của refresh token
  async validate(token: string) {
    const storedToken = await this.refreshTokenRepository.findByToken(token);

    if (!storedToken) {
      throw new UnauthorizedException('Refresh token not found');
    }

    if (storedToken.revoked) {
      throw new UnauthorizedException('Refresh token revoked');
    }

    if (storedToken.expiresAt < new Date()) {
      throw new UnauthorizedException('Refresh token expired');
    }

    return storedToken;
  }

  // Thu hồi token, cung cấp token mới
  async rotate(oldToken: string): Promise<string> {
    const storedToken = await this.validate(oldToken);

    await this.refreshTokenRepository.revoke(oldToken);
    return this.create(storedToken.userId.toString());
  }

  // Thu hồi một token cụ thể
  async revoke(token: string) {
    await this.refreshTokenRepository.revoke(token);
  }

  // Thu hồi tất cả token của người dùng (đăng xuất khỏi tất cả thiết bị)
  async revokeAllByUser(userId: string) {
    await this.refreshTokenRepository.revokeAllByUser(userId);
  }

  private getExpirationDate(): Date {
    const date = new Date();
    date.setDate(date.getDate() + 30);
    return date;
  }
}
