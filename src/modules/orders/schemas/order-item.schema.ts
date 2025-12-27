import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type OrderItemDocument = HydratedDocument<OrderItem>;

@Schema({ timestamps: { createdAt: 'created_at' } })
export class OrderItem {
  @Prop({ type: Types.ObjectId, ref: 'Order', required: true })
  order_id: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Item', required: true })
  item_id: Types.ObjectId;

  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: Number, required: true, min: 1 })
  quantity: number;

  @Prop({ type: Number, required: true })
  unit_price: number;

  @Prop({ type: Number, required: true })
  total_price: number;

  @Prop({ type: String })
  notes: string;
}

export const OrderItemSchema = SchemaFactory.createForClass(OrderItem);
