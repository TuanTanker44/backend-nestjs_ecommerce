import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ProductDocument } from 'src/schemas/product.schema';

@Injectable()
export class ProductRepository {
  constructor(
    @InjectModel(ProductDocument.name)
    private readonly ProductModel: Model<ProductDocument>,
  ) {}
  create(product: Partial<ProductDocument>): Promise<ProductDocument> {
    return this.ProductModel.create(product);
  }
  getById(id: string): Promise<ProductDocument | null> {
    return this.ProductModel.findById(id).exec();
  }
  updateById(
    id: string,
    product: Partial<ProductDocument>,
  ): Promise<ProductDocument | null> {
    return this.ProductModel.findByIdAndUpdate(id, product, {
      new: true,
    }).exec();
  }
  deleteById(id: string): Promise<ProductDocument | null> {
    return this.ProductModel.findByIdAndDelete(id).exec();
  }
}
