import { ApiProperty } from '@nestjs/swagger';

export class SocialLinkResponseDto {
  @ApiProperty({ example: '507f1f77bcf86cd799439015' })
  _id: string;

  @ApiProperty({ example: 'instagram' })
  platform: string;

  @ApiProperty({ example: 'https://instagram.com/myrestaurant' })
  url: string;

  @ApiProperty({ example: 'Follow us on Instagram', required: false })
  label?: string;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  created_at: Date;
}
