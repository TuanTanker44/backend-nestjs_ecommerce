import { Module } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { CartDocument, CartSchema } from 'src/schemas/cart.schema';
import { CartRepository } from './repository/cart.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: CartDocument.name,
        schema: CartSchema,
        collection: 'carts',
      },
    ]),
  ],
  providers: [CartService, CartRepository],
  controllers: [CartController],
})
export class CartModule {}
