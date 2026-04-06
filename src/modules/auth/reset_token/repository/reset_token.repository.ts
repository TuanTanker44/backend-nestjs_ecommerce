import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ResetTokenDocument } from 'src/schemas/resettoken.schema';

@Injectable()
export class ResetTokenRepository {
  constructor(
    @InjectModel(ResetTokenDocument.name)
    private resetTokenModel: Model<ResetTokenDocument>,
  ) {}
  findByUserId(userId: string) {
    return this.resetTokenModel.find({ userId });
  }
  getUnexpired() {
    return this.resetTokenModel.find({
      isUsed: false,
      expiresAt: { $gt: new Date() },
    });
  }
  create(data: Partial<ResetTokenDocument>) {
    return this.resetTokenModel.create(data);
  }
  update(id: string, data: Partial<ResetTokenDocument>) {
    return this.resetTokenModel.findByIdAndUpdate(id, data, { new: true });
  }
  delete(id: string) {
    return this.resetTokenModel.findByIdAndDelete(id);
  }
}
