import { HttpException, HttpStatus } from '@nestjs/common';

export class InventoryNotFoundException extends HttpException {
  constructor(productId?: string, available?: number) {
    super(
      {
        statusCode: HttpStatus.NOT_FOUND,
        errorCode: 'INVENTORY_NOT_FOUND',
        message: 'Product inventory not found',
        details: {
          productId,
          available,
        },
      },
      HttpStatus.NOT_FOUND,
    );
  }
}
