import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsNumber,
  Min,
} from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Burgers', description: 'Category name' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ example: 'burgers', description: 'URL-friendly slug' })
  @IsNotEmpty()
  @IsString()
  slug: string;

  @ApiProperty({
    example: 'Our signature burgers',
    description: 'Category description',
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    example: 'burger-icon',
    description: 'Icon identifier',
    required: false,
  })
  @IsOptional()
  @IsString()
  icon?: string;

  @ApiProperty({
    example: '#FF5733',
    description: 'Color hex code',
    required: false,
  })
  @IsOptional()
  @IsString()
  color?: string;

  @ApiProperty({
    example: 0,
    description: 'Display position',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  position?: number;
}
