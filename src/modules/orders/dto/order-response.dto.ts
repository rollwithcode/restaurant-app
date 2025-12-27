import { ApiProperty } from '@nestjs/swagger';
import { OrderStatus } from '../schemas/order.schema';

export class OrderResponseDto {
  @ApiProperty({ example: '507f1f77bcf86cd799439011' })
  _id: string;

  @ApiProperty({ example: 5 })
  table_number: number;

  @ApiProperty({ example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' })
  session_id: string;

  @ApiProperty({ example: 'John Doe', required: false })
  customer_name?: string;

  @ApiProperty({ example: 'No onions please', required: false })
  customer_notes?: string;

  @ApiProperty({ example: 25.98 })
  subtotal: number;

  @ApiProperty({ example: 2.6 })
  tax: number;

  @ApiProperty({ example: 28.58 })
  total: number;

  @ApiProperty({ example: 'pending', enum: OrderStatus })
  status: OrderStatus;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  placed_at: Date;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  updated_at: Date;
}

export class OrderItemResponseDto {
  @ApiProperty({ example: '507f1f77bcf86cd799439012' })
  _id: string;

  @ApiProperty({ example: '507f1f77bcf86cd799439011' })
  order_id: string;

  @ApiProperty({ example: '507f1f77bcf86cd799439013' })
  item_id: string;

  @ApiProperty({ example: 'Classic Burger' })
  name: string;

  @ApiProperty({ example: 2 })
  quantity: number;

  @ApiProperty({ example: 12.99 })
  unit_price: number;

  @ApiProperty({ example: 25.98 })
  total_price: number;

  @ApiProperty({ example: 'Extra cheese', required: false })
  notes?: string;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  created_at: Date;
}

export class OrderWithItemsResponseDto {
  @ApiProperty({ type: OrderResponseDto })
  order: OrderResponseDto;

  @ApiProperty({ type: [OrderItemResponseDto] })
  items: OrderItemResponseDto[];
}

export class CreateOrderResponseDto {
  @ApiProperty({ example: 'Order placed successfully' })
  message: string;

  @ApiProperty({ type: OrderResponseDto })
  data: OrderResponseDto;
}

export class UpdateOrderStatusResponseDto {
  @ApiProperty({ example: 'Order status updated' })
  message: string;

  @ApiProperty({ type: OrderResponseDto })
  data: OrderResponseDto;
}
