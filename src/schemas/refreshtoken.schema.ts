import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class RefreshTokenDocument extends Document {
  @Prop({ required: true })
  userId!: string;

  @Prop({ required: true, unique: true })
  token!: string;

  @Prop({ required: true })
  deviceId?: string;

  @Prop({ required: true })
  ipAddress!: string;

  @Prop({ required: true })
  userAgent!: string;

  @Prop({ required: true })
  familyId!: string;

  @Prop({ required: true })
  parentTokenId!: string;

  @Prop({ required: true })
  expiresAt!: Date;

  @Prop({ default: false })
  isRevoked!: boolean;
}

export const RefreshTokenSchema =
  SchemaFactory.createForClass(RefreshTokenDocument);
