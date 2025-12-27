import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { Admin } from 'src/shared/decorators/admin.decorator';
import {
  ApiResponseWithArrayModel,
  ApiResponseWithModel,
  ApiResponseNoModel,
} from 'src/shared/decorators/api-response.decorator';
import { MenuCategoryDto, MenuItemDto, ItemImageDto } from './dto/menu-response.dto';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { ItemResponseDto } from './dto/item-response.dto';
import { CreateItemImageDto } from './dto/create-item-image.dto';
import { UpdateItemImageDto } from './dto/update-item-image.dto';
import { ItemImageResponseDto } from './dto/item-image-response.dto';
import { ItemsService } from './items.service';

@ApiTags('Menu')
@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  // ==================== Public Menu Endpoints ====================

  @Get('menu')
  @ApiOperation({
    summary: 'Get full menu',
    description: 'Returns all available menu items grouped by category',
  })
  @ApiResponseWithArrayModel(MenuCategoryDto, 200, 'Menu retrieved successfully')
  async getMenu() {
    return this.itemsService.getMenu();
  }

  @Get('menu/:categorySlug')
  @ApiOperation({
    summary: 'Get items by category',
    description: 'Returns all available items in a specific category',
  })
  @ApiParam({ name: 'categorySlug', example: 'burgers' })
  @ApiResponseWithArrayModel(MenuItemDto, 200, 'Category items retrieved')
  @ApiResponseNoModel(404, 'Category not found')
  async getMenuByCategory(@Param('categorySlug') categorySlug: string) {
    return this.itemsService.getMenuByCategory(categorySlug);
  }

  // ==================== Admin Item Endpoints ====================

  @Post()
  @Admin()
  @ApiOperation({
    summary: 'Create item',
    description: 'Create a new menu item (Admin)',
  })
  @ApiBody({ type: CreateItemDto })
  @ApiResponseWithModel(ItemResponseDto, 201, 'Item created successfully')
  @ApiResponseNoModel(400, 'Validation error or category not found')
  async createItem(@Body() dto: CreateItemDto) {
    return this.itemsService.createItem(dto);
  }

  @Get()
  @Admin()
  @ApiOperation({
    summary: 'Get all items',
    description: 'Returns all items including unavailable ones (Admin)',
  })
  @ApiResponseWithArrayModel(ItemResponseDto, 200, 'Items retrieved successfully')
  async getAllItems() {
    return this.itemsService.getAllItems();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get item by ID',
    description: 'Returns a specific item by its ID',
  })
  @ApiParam({ name: 'id', example: '507f1f77bcf86cd799439012' })
  @ApiResponseWithModel(ItemResponseDto, 200, 'Item retrieved successfully')
  @ApiResponseNoModel(404, 'Item not found')
  async getItemById(@Param('id') id: string) {
    return this.itemsService.getItemByIdAdmin(id);
  }

  @Get('slug/:slug')
  @ApiOperation({
    summary: 'Get item details by slug',
    description: 'Returns detailed information about a specific menu item',
  })
  @ApiParam({ name: 'slug', example: 'classic-burger' })
  @ApiResponseWithModel(MenuItemDto, 200, 'Item details retrieved')
  @ApiResponseNoModel(404, 'Item not found')
  async getItemBySlug(@Param('slug') slug: string) {
    return this.itemsService.getItemBySlug(slug);
  }

  @Patch(':id')
  @Admin()
  @ApiOperation({
    summary: 'Update item',
    description: 'Update an existing item (Admin)',
  })
  @ApiParam({ name: 'id', example: '507f1f77bcf86cd799439012' })
  @ApiBody({ type: UpdateItemDto })
  @ApiResponseWithModel(ItemResponseDto, 200, 'Item updated successfully')
  @ApiResponseNoModel(400, 'Category not found')
  @ApiResponseNoModel(404, 'Item not found')
  async updateItem(@Param('id') id: string, @Body() dto: UpdateItemDto) {
    return this.itemsService.updateItem(id, dto);
  }

  @Delete(':id')
  @Admin()
  @ApiOperation({
    summary: 'Delete item',
    description: 'Delete an item and all its images (Admin)',
  })
  @ApiParam({ name: 'id', example: '507f1f77bcf86cd799439012' })
  @ApiResponseNoModel(200, 'Item deleted successfully')
  @ApiResponseNoModel(404, 'Item not found')
  async deleteItem(@Param('id') id: string) {
    await this.itemsService.deleteItem(id);
    return { message: 'Item deleted successfully' };
  }

  @Patch(':id/availability')
  @Admin()
  @ApiOperation({
    summary: 'Toggle item availability',
    description: 'Toggle the availability status of an item (Admin)',
  })
  @ApiParam({ name: 'id', example: '507f1f77bcf86cd799439012' })
  @ApiResponseWithModel(ItemResponseDto, 200, 'Availability toggled')
  @ApiResponseNoModel(404, 'Item not found')
  async toggleAvailability(@Param('id') id: string) {
    return this.itemsService.toggleAvailability(id);
  }

  // ==================== Admin Image Endpoints ====================

  @Post(':itemId/images')
  @Admin()
  @ApiOperation({
    summary: 'Add image to item',
    description: 'Add a new image to an item (Admin)',
  })
  @ApiParam({ name: 'itemId', example: '507f1f77bcf86cd799439012' })
  @ApiBody({ type: CreateItemImageDto })
  @ApiResponseWithModel(ItemImageResponseDto, 201, 'Image added successfully')
  @ApiResponseNoModel(404, 'Item not found')
  async createImage(
    @Param('itemId') itemId: string,
    @Body() dto: CreateItemImageDto,
  ) {
    return this.itemsService.createImage(itemId, dto);
  }

  @Get(':itemId/images')
  @ApiOperation({
    summary: 'Get item images',
    description: 'Returns all images for a specific item',
  })
  @ApiParam({ name: 'itemId', example: '507f1f77bcf86cd799439012' })
  @ApiResponseWithArrayModel(ItemImageDto, 200, 'Images retrieved successfully')
  @ApiResponseNoModel(404, 'Item not found')
  async getImagesByItem(@Param('itemId') itemId: string) {
    return this.itemsService.getImagesByItem(itemId);
  }

  @Patch('images/:id')
  @Admin()
  @ApiOperation({
    summary: 'Update image',
    description: 'Update an existing image (Admin)',
  })
  @ApiParam({ name: 'id', example: '507f1f77bcf86cd799439011' })
  @ApiBody({ type: UpdateItemImageDto })
  @ApiResponseWithModel(ItemImageResponseDto, 200, 'Image updated successfully')
  @ApiResponseNoModel(404, 'Image not found')
  async updateImage(@Param('id') id: string, @Body() dto: UpdateItemImageDto) {
    return this.itemsService.updateImage(id, dto);
  }

  @Delete('images/:id')
  @Admin()
  @ApiOperation({
    summary: 'Delete image',
    description: 'Delete an image (Admin)',
  })
  @ApiParam({ name: 'id', example: '507f1f77bcf86cd799439011' })
  @ApiResponseNoModel(200, 'Image deleted successfully')
  @ApiResponseNoModel(404, 'Image not found')
  async deleteImage(@Param('id') id: string) {
    await this.itemsService.deleteImage(id);
    return { message: 'Image deleted successfully' };
  }
}
