import { Injectable, UnauthorizedException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { RefreshTokenRepository } from './repository/refreshtoken.repository';
import { UserService } from 'src/modules/user/user.service';
import { GetUserByAdminResponseDto } from 'src/modules/user/dto/get-user-admin.respond.dto';

@Injectable()
export class RefreshTokenService {
  constructor(
    private readonly refreshTokenRepository: RefreshTokenRepository,
    private readonly userService: UserService,
  ) {}
  // Tạo một refresh token mới
  async generate(userId: string): Promise<string> {
    const token = randomUUID();

    await this.refreshTokenRepository.create({
      userId,
      token,
      expiresAt: this.getExpirationDate(),
    });

    return token;
  }

  // Kiểm tra tính hợp lệ của refresh token
  async validate(token: string): Promise<GetUserByAdminResponseDto> {
    const storedToken = await this.refreshTokenRepository.findByToken(token);

    if (!storedToken) {
      throw new UnauthorizedException('Refresh token not found');
    }

    if (storedToken.isRevoked) {
      throw new UnauthorizedException('Refresh token revoked');
    }

    if (storedToken.expiresAt < new Date()) {
      throw new UnauthorizedException('Refresh token expired');
    }

    return this.userService.getUserById(storedToken.userId.toString());
  }

  // Thu hồi token, cung cấp token mới
  async rotate(oldToken: string): Promise<string> {
    const validateOldToken = await this.validate(oldToken);

    await this.refreshTokenRepository.revoke(oldToken);
    return this.generate(validateOldToken.id.toString());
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
