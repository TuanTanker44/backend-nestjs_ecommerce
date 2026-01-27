import { HttpException, HttpStatus } from '@nestjs/common';

export class OutOfStockException extends HttpException {
  constructor(productId?: string, available?: number) {
    super(
      {
        statusCode: HttpStatus.CONFLICT,
        errorCode: 'OUT_OF_STOCK',
        message: 'Product is out of stock',
        details: {
          productId,
          available,
        },
      },
      HttpStatus.CONFLICT,
    );
  }
}
