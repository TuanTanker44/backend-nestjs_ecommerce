import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { CartDocument } from '../../../schemas/cart.schema';

@Injectable()
export class CartRepository {
  constructor(
    @InjectModel(CartDocument.name)
    private readonly cartModel: Model<CartDocument>,
  ) {}
  getByUserId(id: string): Promise<CartDocument | null> {
    return this.cartModel.findOne({ userId: id }).exec();
  }
  create(data: Partial<CartDocument>): Promise<CartDocument> {
    return this.cartModel.create(data);
  }
  updateByUserId(
    userId: string,
    data: Partial<CartDocument>,
  ): Promise<CartDocument | null> {
    return this.cartModel
      .findOneAndUpdate({ userId }, data, { new: true })
      .exec();
  }
  deleteByUserId(userId: string): Promise<CartDocument | null> {
    return this.cartModel.findOneAndDelete({ userId }).exec();
  }
}
