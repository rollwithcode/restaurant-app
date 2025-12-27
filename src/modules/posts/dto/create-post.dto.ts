import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  IsDateString,
} from 'class-validator';

export class CreatePostDto {
  @ApiProperty({
    example: 'instagram',
    description: 'Social media platform (e.g., instagram, facebook, tiktok)',
  })
  @IsNotEmpty()
  @IsString()
  platform: string;

  @ApiProperty({
    example: 'CxYz123ABC',
    description: 'Post ID from the platform',
  })
  @IsNotEmpty()
  @IsString()
  post_id: string;

  @ApiProperty({
    example: 'https://instagram.com/p/CxYz123ABC',
    description: 'URL to the post',
  })
  @IsNotEmpty()
  @IsUrl()
  post_url: string;

  @ApiProperty({
    example: 'https://instagram.com/p/CxYz123ABC/embed',
    description: 'Embeddable URL',
    required: false,
  })
  @IsOptional()
  @IsUrl()
  embed_url?: string;

  @ApiProperty({
    example: 'image',
    description: 'Type of media (image, video, carousel)',
    required: false,
  })
  @IsOptional()
  @IsString()
  media_type?: string;

  @ApiProperty({
    example: 'New menu item alert!',
    description: 'Post title or caption',
    required: false,
  })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty({
    example: 'Check out our new signature burger...',
    description: 'Post description',
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    example: 'https://example.com/thumbnail.jpg',
    description: 'Thumbnail image URL',
    required: false,
  })
  @IsOptional()
  @IsUrl()
  thumbnail_url?: string;

  @ApiProperty({
    example: '2024-01-15T14:30:00.000Z',
    description: 'Original post date',
    required: false,
  })
  @IsOptional()
  @IsDateString()
  posted_at?: string;
}
