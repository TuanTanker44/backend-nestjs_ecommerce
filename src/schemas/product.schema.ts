import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class ProductDocument extends Document {
  @Prop({ required: true })
  name!: string;

  @Prop({ required: true, unique: true })
  slug!: string;

  @Prop({ type: String })
  description?: string;

  @Prop({ required: true })
  price!: number;

  @Prop({ default: 0 })
  discountPrice?: number;

  @Prop({ default: 'VND' })
  currency?: string;

  @Prop({ default: 0 })
  stock?: number;

  @Prop({ default: true })
  isActive?: boolean;

  @Prop({ type: [String], index: true })
  images?: string[];

  @Prop({ type: String, index: true })
  categoryId?: string;

  @Prop({ type: [String], index: true })
  tags?: string[];

  @Prop({ default: 0 })
  sold?: number;

  @Prop({ default: 0 })
  rating?: number;

  @Prop({ default: 0 })
  reviewCount?: number;
}

export const ProductSchema = SchemaFactory.createForClass(ProductDocument);
