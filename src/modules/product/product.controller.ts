import { Controller, Get, Param } from '@nestjs/common';
import { ProductService } from './product.service';
import { Types } from 'mongoose';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}
  @Get(':id')
  getProductById(@Param('id') id: Types.ObjectId) {
    return this.productService.getProductById(id.toString());
  }
}
