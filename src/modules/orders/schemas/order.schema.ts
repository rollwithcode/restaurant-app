import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type OrderDocument = HydratedDocument<Order>;

export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PREPARING = 'preparing',
  READY = 'ready',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
}

@Schema({ timestamps: { createdAt: 'placed_at', updatedAt: 'updated_at' } })
export class Order {
  @Prop({ type: Number, required: true, index: true })
  table_number: number;

  @Prop({ type: String, required: true, index: true })
  session_id: string;

  @Prop({ type: String })
  customer_name: string;

  @Prop({ type: String })
  customer_notes: string;

  @Prop({ type: Number, required: true, default: 0 })
  subtotal: number;

  @Prop({ type: Number, required: true, default: 0 })
  tax: number;

  @Prop({ type: Number, required: true, default: 0 })
  total: number;

  @Prop({ type: String, enum: OrderStatus, default: OrderStatus.PENDING, index: true })
  status: OrderStatus;
}

export const OrderSchema = SchemaFactory.createForClass(Order);

OrderSchema.index({ table_number: 1, session_id: 1 });
OrderSchema.index({ status: 1, placed_at: -1 });
