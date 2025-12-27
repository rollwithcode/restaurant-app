import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, IsUrl } from 'class-validator';

export class CreateSocialLinkDto {
  @ApiProperty({
    example: 'instagram',
    description: 'Platform name (e.g., instagram, facebook, twitter)',
  })
  @IsNotEmpty()
  @IsString()
  platform: string;

  @ApiProperty({
    example: 'https://instagram.com/myrestaurant',
    description: 'URL to the social media page',
  })
  @IsNotEmpty()
  @IsUrl()
  url: string;

  @ApiProperty({
    example: 'Follow us on Instagram',
    description: 'Display label',
    required: false,
  })
  @IsOptional()
  @IsString()
  label?: string;
}
