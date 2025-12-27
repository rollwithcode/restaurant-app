import { Injectable } from '@nestjs/common';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { ORDER_EVENTS } from 'src/shared/constants/events.constants';
import type {
  OrderCreatedEvent,
  OrderStatusChangedEvent,
} from './interfaces/order-events.interface';

type OrderCreatedCallback = (event: OrderCreatedEvent) => void;
type OrderStatusChangedCallback = (event: OrderStatusChangedEvent) => void;

@Injectable()
export class OrderEventsService {
  private readonly createdCallbacks: OrderCreatedCallback[] = [];
  private readonly statusChangedCallbacks: OrderStatusChangedCallback[] = [];

  constructor(private readonly eventEmitter: EventEmitter2) {}

  emitOrderCreated(event: OrderCreatedEvent): void {
    this.eventEmitter.emit(ORDER_EVENTS.CREATED, event);
  }

  emitOrderStatusChanged(event: OrderStatusChangedEvent): void {
    this.eventEmitter.emit(ORDER_EVENTS.STATUS_CHANGED, event);
  }

  onOrderCreated(callback: OrderCreatedCallback): void {
    this.createdCallbacks.push(callback);
  }

  onOrderStatusChanged(callback: OrderStatusChangedCallback): void {
    this.statusChangedCallbacks.push(callback);
  }

  @OnEvent(ORDER_EVENTS.CREATED)
  handleOrderCreated(event: OrderCreatedEvent): void {
    this.createdCallbacks.forEach((cb) => cb(event));
  }

  @OnEvent(ORDER_EVENTS.STATUS_CHANGED)
  handleOrderStatusChanged(event: OrderStatusChangedEvent): void {
    this.statusChangedCallbacks.forEach((cb) => cb(event));
  }
}
