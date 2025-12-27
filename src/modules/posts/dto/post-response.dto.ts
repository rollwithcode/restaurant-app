import { ApiProperty } from '@nestjs/swagger';

export class PostResponseDto {
  @ApiProperty({ example: '507f1f77bcf86cd799439016' })
  _id: string;

  @ApiProperty({ example: 'instagram' })
  platform: string;

  @ApiProperty({ example: 'CxYz123ABC' })
  post_id: string;

  @ApiProperty({ example: 'https://instagram.com/p/CxYz123ABC' })
  post_url: string;

  @ApiProperty({
    example: 'https://instagram.com/p/CxYz123ABC/embed',
    required: false,
  })
  embed_url?: string;

  @ApiProperty({ example: 'image', required: false })
  media_type?: string;

  @ApiProperty({ example: 'New menu item alert!', required: false })
  title?: string;

  @ApiProperty({
    example: 'Check out our new signature burger...',
    required: false,
  })
  description?: string;

  @ApiProperty({
    example: 'https://example.com/thumbnail.jpg',
    required: false,
  })
  thumbnail_url?: string;

  @ApiProperty({ example: '2024-01-15T14:30:00.000Z', required: false })
  posted_at?: Date;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  created_at: Date;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  updated_at: Date;
}
