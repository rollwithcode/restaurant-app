import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsOptional } from 'class-validator';
import { Transform } from 'class-transformer';
import { OrderStatus } from '../schemas/order.schema';

export class OrderFilterDto {
  @ApiProperty({ example: 5, required: false })
  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => parseInt(value, 10))
  table_number?: number;

  @ApiProperty({
    example: 'pending',
    enum: OrderStatus,
    enumName: 'OrderStatus',
    required: false,
  })
  @IsOptional()
  @IsEnum(OrderStatus)
  status?: OrderStatus;

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  @Transform(({ value }) => value === 'true')
  active_only?: boolean;
}
