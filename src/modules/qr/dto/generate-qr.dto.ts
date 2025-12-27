import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsInt, Min } from 'class-validator';

export class GenerateQrDto {
  @ApiProperty({ example: 5, minimum: 1 })
  @IsInt()
  @Min(1)
  table_number: number;
}

export class GenerateBulkQrDto {
  @ApiProperty({ example: [1, 2, 3, 4, 5], type: [Number] })
  @IsArray()
  @IsInt({ each: true })
  @Min(1, { each: true })
  table_numbers: number[];
}

export class QrResponseDto {
  @ApiProperty({ example: 5 })
  table_number: number;

  @ApiProperty({ example: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUg...' })
  qr_code: string;

  @ApiProperty({
    example:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0YWJsZV9udW1iZXIiOjUsInNlc3Npb25faWQiOiJhMWIyYzNkNC1lNWY2LTc4OTAtYWJjZC1lZjEyMzQ1Njc4OTAiLCJpYXQiOjE3MDU0MTk4MDAsImV4cCI6MTcwNTQzMDYwMH0.xxxxx',
  })
  token: string;

  @ApiProperty({ example: '2024-01-17T10:30:00.000Z' })
  expires_at: Date;
}

export class ValidateTokenResponseDto {
  @ApiProperty({ example: true })
  valid: boolean;

  @ApiProperty({ example: 5, required: false })
  table_number?: number;

  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    required: false,
  })
  session_id?: string;

  @ApiProperty({ example: '2024-01-17T10:30:00.000Z', required: false })
  expires_at?: Date;
}
