import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { InventoryDocument } from 'src/schemas/inventory.schema';
import { OutOfStockException } from './exceptions/out-of-stock.exception';
import { InventoryNotFoundException } from './exceptions/inventory-not-found.exception';

@Injectable()
export class InventoryService {
  constructor(
    @InjectModel(InventoryDocument.name)
    private inventoryModel: Model<InventoryDocument>,
  ) {}
  async checkAvailable(productId: string, quantity: number) {
    const inv = await this.inventoryModel.findOne({ productId });

    if (!inv || inv.availableStock < quantity) {
      throw new OutOfStockException(productId, inv ? inv.availableStock : 0);
    }

    return true;
  }
  // Create order or checkout
  async reserve(productId: string, quantity: number) {
    const inv = await this.inventoryModel.findOne({ productId });

    if (!inv) {
      throw new InventoryNotFoundException(productId, 0);
    }

    if (inv.availableStock < quantity) {
      throw new OutOfStockException(productId, inv ? inv.availableStock : 0);
    }

    inv.reservedStock! += quantity;
    inv.availableStock -= quantity;

    await inv.save();
  }
  // Release stock (order fail / cancel)
  async release(productId: string, quantity: number) {
    const inv = await this.inventoryModel.findOne({ productId });

    if (!inv) {
      throw new InventoryNotFoundException(productId, 0);
    }

    inv.reservedStock! -= quantity;
    inv.availableStock += quantity;

    await inv.save();
  }
  // Payment success
  async commit(productId: string, quantity: number) {
    const inv = await this.inventoryModel.findOne({ productId });

    if (!inv) {
      throw new InventoryNotFoundException(productId, 0);
    }

    inv.reservedStock! -= quantity;
    inv.totalStock -= quantity;

    await inv.save();
  }
}
