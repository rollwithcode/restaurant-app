import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsNumber,
  IsUrl,
  Min,
} from 'class-validator';

export class CreateItemImageDto {
  @ApiProperty({ example: 'https://example.com/image.jpg', description: 'Image URL' })
  @IsNotEmpty()
  @IsUrl()
  url: string;

  @ApiProperty({
    example: 'Delicious burger',
    description: 'Alt text for accessibility',
    required: false,
  })
  @IsOptional()
  @IsString()
  alt?: string;

  @ApiProperty({
    example: 0,
    description: 'Display order',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  order?: number;
}
