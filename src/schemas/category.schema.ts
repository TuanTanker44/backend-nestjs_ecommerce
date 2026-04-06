import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class CategoryDocument extends Document {
  @Prop({ required: true })
  name!: string;

  @Prop({ required: true })
  slug!: string;

  @Prop()
  parentId?: string;

  @Prop({ required: true, default: 0 })
  level?: number;

  @Prop()
  path?: string;

  @Prop({ required: true, default: true })
  isActive?: boolean;
}

export const CategorySchema = SchemaFactory.createForClass(CategoryDocument);
