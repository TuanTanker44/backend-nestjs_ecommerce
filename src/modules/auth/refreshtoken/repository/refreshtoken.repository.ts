import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { RefreshTokenDocument } from '../../../../schemas/refreshtoken.schema';

@Injectable()
export class RefreshTokenRepository {
  constructor(
    @InjectModel(RefreshTokenDocument.name)
    private readonly RTmodel: Model<RefreshTokenDocument>,
  ) {}

  create(data: Partial<RefreshTokenDocument>) {
    return this.RTmodel.create(data);
  }

  findByToken(token: string) {
    return this.RTmodel.findOne({ token });
  }

  revoke(token: string) {
    return this.RTmodel.updateOne({ token }, { revoked: true });
  }

  revokeAllByUser(userId: string) {
    return this.RTmodel.updateMany({ userId }, { revoked: true });
  }
}
