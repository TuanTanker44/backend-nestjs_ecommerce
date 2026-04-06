import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class UserDocument extends Document {
  @Prop({ required: true, unique: true, index: true })
  email!: string;

  @Prop({ unique: true, sparse: true })
  username?: string;

  @Prop({ required: true })
  passwordHash!: string;

  @Prop({ default: 'LOCAL' })
  provider!: 'LOCAL' | 'GOOGLE' | 'FACEBOOK';

  @Prop()
  firstName?: string;

  @Prop()
  lastName?: string;

  @Prop()
  address?: Array<string>;

  @Prop({ enum: ['MALE', 'FEMALE', 'OTHER'] })
  gender?: string;

  @Prop()
  phone?: string;

  @Prop()
  birthDate?: string;

  @Prop()
  avatarUrl?: string;

  @Prop({ type: [String], default: ['CUSTOMER'] })
  roles!: string[];

  @Prop({ enum: ['ACTIVE', 'INACTIVE', 'BANNED'], default: 'ACTIVE' })
  status!: string;

  @Prop({ default: 0 })
  tokenVersion!: number;

  @Prop()
  lastLoginAt?: Date;

  @Prop()
  createdAt!: Date;

  @Prop()
  updatedAt!: Date;

  @Prop()
  deletedAt?: Date;
}

export const UserSchema = SchemaFactory.createForClass(UserDocument);
