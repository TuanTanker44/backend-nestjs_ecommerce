import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { RefreshTokenDocument } from '../../../schemas/refreshtoken.schema';

@Injectable()
export class RefreshTokenRepository {
  constructor(
    @InjectModel(RefreshTokenDocument.name)
    private readonly model: Model<RefreshTokenDocument>,
  ) {}

  create(data: Partial<RefreshTokenDocument>) {
    return this.model.create(data);
  }

  findByToken(token: string) {
    return this.model.findOne({ token });
  }

  revoke(token: string) {
    return this.model.updateOne({ token }, { revoked: true });
  }

  revokeAllByUser(userId: string) {
    return this.model.updateMany({ userId }, { revoked: true });
  }
}
