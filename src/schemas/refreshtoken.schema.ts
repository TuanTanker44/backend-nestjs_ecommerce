import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class RefreshTokenDocument extends Document {
  @Prop({ required: true })
  userId!: string;

  @Prop({ required: true, unique: true })
  token!: string;

  @Prop({ required: true })
  expiresAt!: Date;

  @Prop({ default: false })
  revoked!: boolean;

  @Prop()
  deviceId?: string;
}

export const RefreshTokenSchema =
  SchemaFactory.createForClass(RefreshTokenDocument);
