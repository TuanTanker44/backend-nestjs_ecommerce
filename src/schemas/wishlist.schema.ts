import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class WishlistDocument extends Document {
  @Prop({
    type: Types.ObjectId,
    ref: 'user',
    required: true,
    unique: true,
    index: true,
  })
  userId!: Types.ObjectId;

  @Prop({
    type: [Types.ObjectId],
    ref: 'product',
    default: [],
    index: true,
  })
  productIds!: Types.ObjectId[];
}

export const WishlistSchema = SchemaFactory.createForClass(WishlistDocument);
