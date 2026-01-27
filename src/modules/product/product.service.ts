import { Injectable } from '@nestjs/common';
import { ProductRepository } from './repository/product.repository';

@Injectable()
export class ProductService {
  constructor(private readonly productRepository: ProductRepository) {}
  createProduct(product: Partial<any>): Promise<any> {
    return this.productRepository.create(product);
  }
  getProductById(id: string): Promise<any> {
    return this.productRepository.getById(id);
  }
  updateProductById(id: string, product: Partial<any>): Promise<any> {
    return this.productRepository.updateById(id, product);
  }
  deleteProductById(id: string): Promise<any> {
    return this.productRepository.deleteById(id);
  }
  // async isAvailable(id: string): Promise<boolean> {
  //   const product = await this.productRepository.getById(id);
  //   if (!product) {
  //     return false;
  //   }
  //   return product.isActive && product.stock! > 0 ? true : false;
  // }
}
