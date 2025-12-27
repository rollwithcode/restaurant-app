import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsOptional,
  IsString,
  IsEmail,
  IsUrl,
  ValidateNested,
  IsObject,
} from 'class-validator';

export class AddressDto {
  @ApiProperty({ example: '123 Main St', required: false })
  @IsOptional()
  @IsString()
  street?: string;

  @ApiProperty({ example: 'New York', required: false })
  @IsOptional()
  @IsString()
  city?: string;

  @ApiProperty({ example: 'NY', required: false })
  @IsOptional()
  @IsString()
  state?: string;

  @ApiProperty({ example: '10001', required: false })
  @IsOptional()
  @IsString()
  postal_code?: string;

  @ApiProperty({ example: 'USA', required: false })
  @IsOptional()
  @IsString()
  country?: string;
}

export class OpeningHoursDto {
  @ApiProperty({ example: '09:00 - 22:00', required: false })
  @IsOptional()
  @IsString()
  monday?: string;

  @ApiProperty({ example: '09:00 - 22:00', required: false })
  @IsOptional()
  @IsString()
  tuesday?: string;

  @ApiProperty({ example: '09:00 - 22:00', required: false })
  @IsOptional()
  @IsString()
  wednesday?: string;

  @ApiProperty({ example: '09:00 - 22:00', required: false })
  @IsOptional()
  @IsString()
  thursday?: string;

  @ApiProperty({ example: '09:00 - 23:00', required: false })
  @IsOptional()
  @IsString()
  friday?: string;

  @ApiProperty({ example: '10:00 - 23:00', required: false })
  @IsOptional()
  @IsString()
  saturday?: string;

  @ApiProperty({ example: '10:00 - 21:00', required: false })
  @IsOptional()
  @IsString()
  sunday?: string;
}

export class ContactDto {
  @ApiProperty({ example: '+1-555-123-4567', required: false })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({ example: 'info@restaurant.com', required: false })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ example: 'https://restaurant.com', required: false })
  @IsOptional()
  @IsUrl()
  website?: string;
}

export class UpdateCompanyDto {
  @ApiProperty({ example: 'My Restaurant', required: false })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ example: 'my-restaurant', required: false })
  @IsOptional()
  @IsString()
  slug?: string;

  @ApiProperty({ type: AddressDto, required: false })
  @IsOptional()
  @ValidateNested()
  @Type(() => AddressDto)
  address?: AddressDto;

  @ApiProperty({ type: OpeningHoursDto, required: false })
  @IsOptional()
  @ValidateNested()
  @Type(() => OpeningHoursDto)
  opening_hours?: OpeningHoursDto;

  @ApiProperty({ type: ContactDto, required: false })
  @IsOptional()
  @ValidateNested()
  @Type(() => ContactDto)
  contact?: ContactDto;

  @ApiProperty({
    example: { description: 'Best restaurant in town', founded: 2020 },
    required: false,
  })
  @IsOptional()
  @IsObject()
  info?: Record<string, unknown>;
}
