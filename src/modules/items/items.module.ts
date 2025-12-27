import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ItemsService } from './items.service';
import { ItemsController } from './items.controller';
import { CategoriesController } from './categories.controller';
import { Item, ItemSchema } from './schemas/item.schema';
import { Category, CategorySchema } from './schemas/category.schema';
import { ItemImage, ItemImageSchema } from './schemas/item-image.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Item.name, schema: ItemSchema },
      { name: Category.name, schema: CategorySchema },
      { name: ItemImage.name, schema: ItemImageSchema },
    ]),
  ],
  providers: [ItemsService],
  controllers: [ItemsController, CategoriesController],
  exports: [MongooseModule, ItemsService],
})
export class ItemsModule {}
