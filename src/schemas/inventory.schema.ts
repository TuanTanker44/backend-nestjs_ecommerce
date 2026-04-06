import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class InventoryDocument extends Document {
  @Prop({ required: true, unique: true })
  productId!: string;

  @Prop({ required: true })
  totalStock!: number;

  @Prop({ default: 0 })
  reservedStock?: number;

  @Prop({ required: true })
  availableStock!: number;

  @Prop({ default: 0 })
  soldStock?: number;

  @Prop({ default: 0 })
  version?: number;
}

export const InventorySchema = SchemaFactory.createForClass(InventoryDocument);
