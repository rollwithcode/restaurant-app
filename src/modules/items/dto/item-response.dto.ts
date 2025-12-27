import { ApiProperty } from '@nestjs/swagger';

export class ItemResponseDto {
  @ApiProperty({ example: '507f1f77bcf86cd799439012' })
  _id: string;

  @ApiProperty({ example: '507f1f77bcf86cd799439013' })
  category_id: string;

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

  @ApiProperty({
    example: { calories: 650, allergens: ['gluten', 'dairy'] },
    required: false,
  })
  metadata?: Record<string, unknown>;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  created_at: Date;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  updated_at: Date;
}
