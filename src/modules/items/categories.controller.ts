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
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { CategoryResponseDto } from './dto/category-response.dto';
import { ItemsService } from './items.service';

@ApiTags('Categories')
@Controller('categories')
export class CategoriesController {
  constructor(private readonly itemsService: ItemsService) {}

  @Post()
  @Admin()
  @ApiOperation({
    summary: 'Create category',
    description: 'Create a new menu category (Admin)',
  })
  @ApiBody({ type: CreateCategoryDto })
  @ApiResponseWithModel(CategoryResponseDto, 201, 'Category created successfully')
  @ApiResponseNoModel(400, 'Validation error')
  async createCategory(@Body() dto: CreateCategoryDto) {
    return this.itemsService.createCategory(dto);
  }

  @Get()
  @ApiOperation({
    summary: 'Get all categories',
    description: 'Returns all menu categories sorted by position',
  })
  @ApiResponseWithArrayModel(CategoryResponseDto, 200, 'Categories retrieved successfully')
  async getAllCategories() {
    return this.itemsService.getAllCategories();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get category by ID',
    description: 'Returns a specific category by its ID',
  })
  @ApiParam({ name: 'id', example: '507f1f77bcf86cd799439013' })
  @ApiResponseWithModel(CategoryResponseDto, 200, 'Category retrieved successfully')
  @ApiResponseNoModel(404, 'Category not found')
  async getCategoryById(@Param('id') id: string) {
    return this.itemsService.getCategoryById(id);
  }

  @Patch(':id')
  @Admin()
  @ApiOperation({
    summary: 'Update category',
    description: 'Update an existing category (Admin)',
  })
  @ApiParam({ name: 'id', example: '507f1f77bcf86cd799439013' })
  @ApiBody({ type: UpdateCategoryDto })
  @ApiResponseWithModel(CategoryResponseDto, 200, 'Category updated successfully')
  @ApiResponseNoModel(404, 'Category not found')
  async updateCategory(@Param('id') id: string, @Body() dto: UpdateCategoryDto) {
    return this.itemsService.updateCategory(id, dto);
  }

  @Delete(':id')
  @Admin()
  @ApiOperation({
    summary: 'Delete category',
    description: 'Delete a category. Fails if category has items. (Admin)',
  })
  @ApiParam({ name: 'id', example: '507f1f77bcf86cd799439013' })
  @ApiResponseNoModel(200, 'Category deleted successfully')
  @ApiResponseNoModel(400, 'Category has items')
  @ApiResponseNoModel(404, 'Category not found')
  async deleteCategory(@Param('id') id: string) {
    await this.itemsService.deleteCategory(id);
    return { message: 'Category deleted successfully' };
  }
}
