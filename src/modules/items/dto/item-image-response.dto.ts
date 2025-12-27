import { ApiProperty } from '@nestjs/swagger';

export class ItemImageResponseDto {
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

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  created_at: Date;
}
