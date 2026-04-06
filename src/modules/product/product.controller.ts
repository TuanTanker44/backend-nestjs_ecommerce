import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ProductService } from './product.service';
import { Types } from 'mongoose';
import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  getProductById(@Param('id') id: Types.ObjectId) {
    return this.productService.getProductById(id.toString());
  }
}
