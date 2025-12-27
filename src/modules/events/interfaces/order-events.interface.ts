import { OrderStatus } from 'src/modules/orders/schemas/order.schema';

export interface OrderCreatedEvent {
  orderId: string;
  tableNumber: number;
  sessionId: string;
  total: number;
  status: OrderStatus;
  placedAt: Date;
}

export interface OrderStatusChangedEvent {
  orderId: string;
  tableNumber: number;
  sessionId: string;
  previousStatus: OrderStatus;
  newStatus: OrderStatus;
  updatedAt: Date;
}
