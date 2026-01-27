import { Module } from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { InventoryController } from './inventory.controller';
import { MongooseModule } from '@nestjs/mongoose';
import {
  InventoryDocument,
  InventorySchema,
} from 'src/schemas/inventory.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: InventoryDocument.name,
        schema: InventorySchema,
        collection: 'inventories',
      },
    ]),
  ],
  providers: [InventoryService],
  controllers: [InventoryController],
})
export class InventoryModule {}
