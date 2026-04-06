import { Body, Controller, Delete, Get, Param, Patch } from '@nestjs/common';
import { CartService } from './cart.service';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}
  @Get('/:userId/items')
  getItems(@Param('userId') userId: string) {
    return this.cartService.getItemsByUserId(userId);
  }
  @Patch('/:userId/items/add')
  updateItems(
    @Param('userId') userId: string,
    @Body('items')
    items: { productId: string; quantity: number; price: number }[],
  ) {
    return this.cartService.updateItemQuantity(userId, items);
  }
  @Patch('/:userId/items/remove')
  removeItems(
    @Param('userId') userId: string,
    @Body('items')
    items: { productId: string; quantity: number; price: number }[],
  ) {
    return this.cartService.removeItems(userId, items);
  }
  @Delete('/:userId')
  deleteCart(@Param('userId') userId: string) {
    return this.cartService.deleteCartByUserId(userId);
  }
}
