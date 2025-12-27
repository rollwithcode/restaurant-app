import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsNumber,
  IsBoolean,
  IsArray,
  IsObject,
  IsMongoId,
  Min,
} from 'class-validator';

export class CreateItemDto {
  @ApiProperty({
    example: '507f1f77bcf86cd799439013',
    description: 'Category ID',
  })
  @IsNotEmpty()
  @IsMongoId()
  category_id: string;

  @ApiProperty({ example: 'Classic Burger', description: 'Item name' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ example: 'classic-burger', description: 'URL-friendly slug' })
  @IsNotEmpty()
  @IsString()
  slug: string;

  @ApiProperty({
    example: 'A delicious classic beef burger',
    description: 'Item description',
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    example: ['beef patty', 'lettuce', 'tomato', 'cheese'],
    description: 'List of ingredients',
    required: false,
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  ingredients?: string[];

  @ApiProperty({ example: 12.99, description: 'Item price' })
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({
    example: 15,
    description: 'Preparation time in minutes',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  time_to_prepare?: number;

  @ApiProperty({
    example: true,
    description: 'Is item available',
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  available?: boolean;

  @ApiProperty({
    example: { calories: 650, allergens: ['gluten', 'dairy'] },
    description: 'Additional metadata',
    required: false,
  })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;
}
