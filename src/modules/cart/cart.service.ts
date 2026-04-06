import { Injectable, NotFoundException } from '@nestjs/common';
import { CartRepository } from './repository/cart.repository';

interface CartItem {
  productId: string;
  quantity: number;
  price: number;
}

@Injectable()
export class CartService {
  constructor(private readonly cartRepository: CartRepository) {}
  async getItemsByUserId(userId: string) {
    const cart = await this.cartRepository.getByUserId(userId);
    if (!cart) {
      throw new NotFoundException('Cart not found');
    }
    return cart.items;
  }
  async addItems(userId: string, items: CartItem[]) {
    const cart = await this.cartRepository.getByUserId(userId);
    if (!cart) {
      const newCart = await this.cartRepository.create({
        userId,
        items: items,
      });
      return newCart;
    }
    const currentItems = cart.items || [];
    const updatedItems: CartItem[] = [...currentItems, ...items];
    const newCart = await this.cartRepository.updateByUserId(userId, {
      items: updatedItems,
    });
    if (!newCart) {
      throw new Error('Error updating cart on add items');
    }
    return newCart;
  }
  async removeItems(userId: string, items: CartItem[]) {
    const cart = await this.cartRepository.getByUserId(userId);
    if (!cart) {
      throw new NotFoundException('Cart not found');
    }
    const currentItems = cart.items || [];
    const updatedItems = currentItems.filter(
      (currentItem) =>
        !items.some((item) => item.productId === currentItem.productId),
    );
    const newCart = await this.cartRepository.updateByUserId(userId, {
      items: updatedItems,
    });
    if (!newCart) {
      throw new Error('Error updating cart on remove items');
    }
    return newCart;
  }
  async updateItemQuantity(userId: string, items: CartItem[]) {
    const cart = await this.cartRepository.getByUserId(userId);
    if (!cart) {
      throw new NotFoundException('Cart not found');
    }
    const currentItems = cart.items || [];
    const updatedItems = currentItems.map((currentItem) => {
      const item = items.find((i) => i.productId === currentItem.productId);
      if (item) {
        return { ...currentItem, quantity: item.quantity, price: item.price };
      }
      return currentItem;
    });
    const newCart = await this.cartRepository.updateByUserId(userId, {
      items: updatedItems,
    });
    if (!newCart) {
      throw new Error('Error updating cart on update item quantity');
    }
    return newCart;
  }
  async deleteCartByUserId(userId: string) {
    const cart = await this.cartRepository.deleteByUserId(userId);
    if (!cart) {
      throw new NotFoundException('Cart not found');
    }
    return cart;
  }
}
