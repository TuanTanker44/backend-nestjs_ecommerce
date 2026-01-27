import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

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
}

export const InventorySchema = SchemaFactory.createForClass(InventoryDocument);
