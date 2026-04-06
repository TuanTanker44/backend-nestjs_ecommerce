import { Injectable } from '@nestjs/common';
import { ResetTokenRepository } from './repository/reset_token.repository';
import * as crypto from 'crypto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class ResetTokenService {
  constructor(private readonly resetTokenRepository: ResetTokenRepository) {}
  async generateResetToken(userId: string) {
    const rawToken = crypto.randomBytes(32).toString('hex');

    const tokenHash = await bcrypt.hash(rawToken, 10);

    const resetToken = await this.resetTokenRepository.create({
      userId,
      tokenHash,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000), // 15m
    });

    return resetToken;
  }
  async validateResetToken(token: string) {
    const resetTokens = await this.resetTokenRepository.getUnexpired();
    for (const record of resetTokens) {
      const isMatch = await bcrypt.compare(token, record.tokenHash);
      if (isMatch) {
        return record;
      }
    }
  }
  resetPasswordSuccessHandler(tokenId: string) {
    const existingToken = this.resetTokenRepository.update(tokenId, {
      isUsed: true,
    });
    return existingToken;
  }
}
