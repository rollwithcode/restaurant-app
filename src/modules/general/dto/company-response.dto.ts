import { ApiProperty } from '@nestjs/swagger';

export class AddressResponseDto {
  @ApiProperty({ example: '123 Main St', required: false })
  street?: string;

  @ApiProperty({ example: 'New York', required: false })
  city?: string;

  @ApiProperty({ example: 'NY', required: false })
  state?: string;

  @ApiProperty({ example: '10001', required: false })
  postal_code?: string;

  @ApiProperty({ example: 'USA', required: false })
  country?: string;
}

export class OpeningHoursResponseDto {
  @ApiProperty({ example: '09:00 - 22:00', required: false })
  monday?: string;

  @ApiProperty({ example: '09:00 - 22:00', required: false })
  tuesday?: string;

  @ApiProperty({ example: '09:00 - 22:00', required: false })
  wednesday?: string;

  @ApiProperty({ example: '09:00 - 22:00', required: false })
  thursday?: string;

  @ApiProperty({ example: '09:00 - 23:00', required: false })
  friday?: string;

  @ApiProperty({ example: '10:00 - 23:00', required: false })
  saturday?: string;

  @ApiProperty({ example: '10:00 - 21:00', required: false })
  sunday?: string;
}

export class ContactResponseDto {
  @ApiProperty({ example: '+1-555-123-4567', required: false })
  phone?: string;

  @ApiProperty({ example: 'info@restaurant.com', required: false })
  email?: string;

  @ApiProperty({ example: 'https://restaurant.com', required: false })
  website?: string;
}

export class CompanyResponseDto {
  @ApiProperty({ example: '507f1f77bcf86cd799439014' })
  _id: string;

  @ApiProperty({ example: 'My Restaurant' })
  name: string;

  @ApiProperty({ example: 'my-restaurant' })
  slug: string;

  @ApiProperty({ type: AddressResponseDto, required: false })
  address?: AddressResponseDto;

  @ApiProperty({ type: OpeningHoursResponseDto, required: false })
  opening_hours?: OpeningHoursResponseDto;

  @ApiProperty({ type: ContactResponseDto, required: false })
  contact?: ContactResponseDto;

  @ApiProperty({
    example: { description: 'Best restaurant in town', founded: 2020 },
    required: false,
  })
  info?: Record<string, unknown>;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  created_at: Date;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  updated_at: Date;
}
