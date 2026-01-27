import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class CartDocument extends Document {
  @Prop({ required: true })
  userId!: string;

  @Prop({ type: [{ productId: String, quantity: Number }], default: [] })
  items!: Array<{ productId: string; quantity: number }>;

  @Prop()
  updatedAt?: Date;
}

export const CartSchema = SchemaFactory.createForClass(CartDocument);
