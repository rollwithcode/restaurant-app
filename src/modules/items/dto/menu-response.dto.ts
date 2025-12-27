import { ApiProperty } from '@nestjs/swagger';

export class ItemImageDto {
  @ApiProperty({ example: '507f1f77bcf86cd799439011' })
  _id: string;

  @ApiProperty({ example: '507f1f77bcf86cd799439012' })
  item_id: string;

  @ApiProperty({ example: 'https://example.com/image.jpg' })
  url: string;

  @ApiProperty({ example: 'Delicious burger', required: false })
  alt?: string;

  @ApiProperty({ example: 0 })
  order: number;
}

export class MenuItemDto {
  @ApiProperty({ example: '507f1f77bcf86cd799439012' })
  _id: string;

  @ApiProperty({ example: 'Classic Burger' })
  name: string;

  @ApiProperty({ example: 'classic-burger' })
  slug: string;

  @ApiProperty({ example: 'A delicious classic beef burger', required: false })
  description?: string;

  @ApiProperty({ example: ['beef patty', 'lettuce', 'tomato', 'cheese'] })
  ingredients: string[];

  @ApiProperty({ example: 12.99 })
  price: number;

  @ApiProperty({ example: 15, required: false })
  time_to_prepare?: number;

  @ApiProperty({ example: true })
  available: boolean;

  @ApiProperty({ type: [ItemImageDto] })
  images: ItemImageDto[];
}

export class MenuCategoryDto {
  @ApiProperty({ example: '507f1f77bcf86cd799439013' })
  _id: string;

  @ApiProperty({ example: 'Burgers' })
  name: string;

  @ApiProperty({ example: 'burgers' })
  slug: string;

  @ApiProperty({ example: 'Our signature burgers', required: false })
  description?: string;

  @ApiProperty({ example: 'burger-icon', required: false })
  icon?: string;

  @ApiProperty({ example: '#FF5733', required: false })
  color?: string;

  @ApiProperty({ example: 1 })
  position: number;

  @ApiProperty({ type: [MenuItemDto] })
  items: MenuItemDto[];
}
