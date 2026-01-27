import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({
  timestamps: true,
  versionKey: false,
})
export class Order extends Document {
  @Prop({ type: Types.ObjectId, required: true })
  userId!: Types.ObjectId;

  @Prop({ required: true })
  orderCode!: string;

  @Prop({
    type: [
      {
        productId: Types.ObjectId,
        quantity: Number,
        price: Number,
      },
    ],
  })
  items?: {
    productId: Types.ObjectId;
    quantity: number;
    price: number;
  }[];

  @Prop({ required: true })
  totalAmount!: number;

  @Prop({ default: 'PENDING' })
  status!: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
