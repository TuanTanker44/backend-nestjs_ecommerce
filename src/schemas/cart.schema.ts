import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class CartDocument extends Document {
  @Prop({ required: true })
  userId!: string;

  @Prop({
    type: [{ productId: String, quantity: Number, price: Number }],
  })
  items!: Array<{ productId: string; quantity: number; price: number }>;

  @Prop({ required: true, default: 'ACTIVE' })
  status!: string;

  @Prop()
  updatedAt?: Date;
}

export const CartSchema = SchemaFactory.createForClass(CartDocument);
