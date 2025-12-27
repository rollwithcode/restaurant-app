import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Category, CategoryDocument } from './schemas/category.schema';
import { Item, ItemDocument } from './schemas/item.schema';
import { ItemImage, ItemImageDocument } from './schemas/item-image.schema';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { CreateItemImageDto } from './dto/create-item-image.dto';
import { UpdateItemImageDto } from './dto/update-item-image.dto';

export interface MenuCategory {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  color?: string;
  position: number;
  items: MenuItemWithImages[];
}

export interface MenuItemWithImages {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  ingredients: string[];
  price: number;
  time_to_prepare?: number;
  available: boolean;
  images: ItemImageDocument[];
}

@Injectable()
export class ItemsService {
  constructor(
    @InjectModel(Item.name) private itemModel: Model<ItemDocument>,
    @InjectModel(Category.name) private categoryModel: Model<CategoryDocument>,
    @InjectModel(ItemImage.name)
    private itemImageModel: Model<ItemImageDocument>,
  ) {}

  // ==================== Menu Methods (Public) ====================

  async getMenu(): Promise<MenuCategory[]> {
    const categories = await this.categoryModel
      .find()
      .sort({ position: 1 })
      .lean();

    const items = await this.itemModel.find({ available: true }).lean();

    const itemIds = items.map((item) => item._id);
    const images = await this.itemImageModel
      .find({ item_id: { $in: itemIds } })
      .sort({ order: 1 })
      .lean();

    const imagesByItem = new Map<string, ItemImageDocument[]>();
    for (const image of images) {
      const itemId = image.item_id.toString();
      if (!imagesByItem.has(itemId)) {
        imagesByItem.set(itemId, []);
      }
      imagesByItem.get(itemId)!.push(image as ItemImageDocument);
    }

    const itemsByCategory = new Map<string, MenuItemWithImages[]>();
    for (const item of items) {
      const categoryId = item.category_id.toString();
      if (!itemsByCategory.has(categoryId)) {
        itemsByCategory.set(categoryId, []);
      }
      itemsByCategory.get(categoryId)!.push({
        _id: item._id.toString(),
        name: item.name,
        slug: item.slug,
        description: item.description,
        ingredients: item.ingredients,
        price: item.price,
        time_to_prepare: item.time_to_prepare,
        available: item.available,
        images: imagesByItem.get(item._id.toString()) || [],
      });
    }

    return categories.map((category) => ({
      _id: category._id.toString(),
      name: category.name,
      slug: category.slug,
      description: category.description,
      icon: category.icon,
      color: category.color,
      position: category.position,
      items: itemsByCategory.get(category._id.toString()) || [],
    }));
  }

  async getMenuByCategory(categorySlug: string): Promise<MenuItemWithImages[]> {
    const category = await this.categoryModel.findOne({ slug: categorySlug });
    if (!category) {
      throw new NotFoundException('Category not found');
    }

    const items = await this.itemModel
      .find({ category_id: category._id, available: true })
      .lean();

    const itemIds = items.map((item) => item._id);
    const images = await this.itemImageModel
      .find({ item_id: { $in: itemIds } })
      .sort({ order: 1 })
      .lean();

    const imagesByItem = new Map<string, ItemImageDocument[]>();
    for (const image of images) {
      const itemId = image.item_id.toString();
      if (!imagesByItem.has(itemId)) {
        imagesByItem.set(itemId, []);
      }
      imagesByItem.get(itemId)!.push(image as ItemImageDocument);
    }

    return items.map((item) => ({
      _id: item._id.toString(),
      name: item.name,
      slug: item.slug,
      description: item.description,
      ingredients: item.ingredients,
      price: item.price,
      time_to_prepare: item.time_to_prepare,
      available: item.available,
      images: imagesByItem.get(item._id.toString()) || [],
    }));
  }

  async getItemBySlug(slug: string): Promise<MenuItemWithImages> {
    const item = await this.itemModel.findOne({ slug }).lean();
    if (!item) {
      throw new NotFoundException('Item not found');
    }

    const images = await this.itemImageModel
      .find({ item_id: item._id })
      .sort({ order: 1 })
      .lean();

    return {
      _id: item._id.toString(),
      name: item.name,
      slug: item.slug,
      description: item.description,
      ingredients: item.ingredients,
      price: item.price,
      time_to_prepare: item.time_to_prepare,
      available: item.available,
      images: images as ItemImageDocument[],
    };
  }

  async getItemById(id: string): Promise<ItemDocument | null> {
    return this.itemModel.findById(id);
  }

  async validateItemsExist(itemIds: string[]): Promise<boolean> {
    const count = await this.itemModel.countDocuments({
      _id: { $in: itemIds },
      available: true,
    });
    return count === itemIds.length;
  }

  // ==================== Category CRUD (Admin) ====================

  async createCategory(dto: CreateCategoryDto): Promise<CategoryDocument> {
    const category = new this.categoryModel(dto);
    return category.save();
  }

  async getAllCategories(): Promise<CategoryDocument[]> {
    return this.categoryModel.find().sort({ position: 1 });
  }

  async getCategoryById(id: string): Promise<CategoryDocument> {
    const category = await this.categoryModel.findById(id);
    if (!category) {
      throw new NotFoundException('Category not found');
    }
    return category;
  }

  async updateCategory(
    id: string,
    dto: UpdateCategoryDto,
  ): Promise<CategoryDocument> {
    const category = await this.categoryModel.findByIdAndUpdate(id, dto, {
      new: true,
    });
    if (!category) {
      throw new NotFoundException('Category not found');
    }
    return category;
  }

  async deleteCategory(id: string): Promise<void> {
    const itemCount = await this.itemModel.countDocuments({ category_id: id });
    if (itemCount > 0) {
      throw new BadRequestException(
        `Cannot delete category with ${itemCount} items. Remove or reassign items first.`,
      );
    }

    const result = await this.categoryModel.findByIdAndDelete(id);
    if (!result) {
      throw new NotFoundException('Category not found');
    }
  }

  // ==================== Item CRUD (Admin) ====================

  async createItem(dto: CreateItemDto): Promise<ItemDocument> {
    const categoryExists = await this.categoryModel.exists({
      _id: dto.category_id,
    });
    if (!categoryExists) {
      throw new BadRequestException('Category not found');
    }

    const item = new this.itemModel({
      ...dto,
      category_id: new Types.ObjectId(dto.category_id),
    });
    return item.save();
  }

  async getAllItems(): Promise<ItemDocument[]> {
    return this.itemModel.find().sort({ created_at: -1 });
  }

  async getItemByIdAdmin(id: string): Promise<ItemDocument> {
    const item = await this.itemModel.findById(id);
    if (!item) {
      throw new NotFoundException('Item not found');
    }
    return item;
  }

  async updateItem(id: string, dto: UpdateItemDto): Promise<ItemDocument> {
    if (dto.category_id) {
      const categoryExists = await this.categoryModel.exists({
        _id: dto.category_id,
      });
      if (!categoryExists) {
        throw new BadRequestException('Category not found');
      }
    }

    const updateData: Record<string, unknown> = { ...dto };
    if (dto.category_id) {
      updateData.category_id = new Types.ObjectId(dto.category_id);
    }

    const item = await this.itemModel.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    if (!item) {
      throw new NotFoundException('Item not found');
    }
    return item;
  }

  async deleteItem(id: string): Promise<void> {
    await this.itemImageModel.deleteMany({ item_id: id });

    const result = await this.itemModel.findByIdAndDelete(id);
    if (!result) {
      throw new NotFoundException('Item not found');
    }
  }

  async toggleAvailability(id: string): Promise<ItemDocument> {
    const item = await this.itemModel.findById(id);
    if (!item) {
      throw new NotFoundException('Item not found');
    }

    item.available = !item.available;
    return item.save();
  }

  // ==================== ItemImage CRUD (Admin) ====================

  async createImage(
    itemId: string,
    dto: CreateItemImageDto,
  ): Promise<ItemImageDocument> {
    const itemExists = await this.itemModel.exists({ _id: itemId });
    if (!itemExists) {
      throw new NotFoundException('Item not found');
    }

    const image = new this.itemImageModel({
      ...dto,
      item_id: new Types.ObjectId(itemId),
    });
    return image.save();
  }

  async getImagesByItem(itemId: string): Promise<ItemImageDocument[]> {
    const itemExists = await this.itemModel.exists({ _id: itemId });
    if (!itemExists) {
      throw new NotFoundException('Item not found');
    }

    return this.itemImageModel.find({ item_id: itemId }).sort({ order: 1 });
  }

  async updateImage(
    id: string,
    dto: UpdateItemImageDto,
  ): Promise<ItemImageDocument> {
    const image = await this.itemImageModel.findByIdAndUpdate(id, dto, {
      new: true,
    });
    if (!image) {
      throw new NotFoundException('Image not found');
    }
    return image;
  }

  async deleteImage(id: string): Promise<void> {
    const result = await this.itemImageModel.findByIdAndDelete(id);
    if (!result) {
      throw new NotFoundException('Image not found');
    }
  }
}
