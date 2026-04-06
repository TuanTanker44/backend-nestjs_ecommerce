import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class VerifyTokenDocument extends Document {
  @Prop({ required: true })
  userId!: string;

  @Prop({ required: true })
  tokenHash!: string;

  @Prop({ required: true })
  expiresAt!: Date;

  @Prop({ default: false })
  isUsed!: boolean;
}

export const VerifyTokenSchema =
  SchemaFactory.createForClass(VerifyTokenDocument);
