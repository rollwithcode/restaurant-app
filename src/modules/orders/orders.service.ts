import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { TableSession } from '../auth/interfaces/table-session.interface';
import { OrderEventsService } from '../events/order-events.service';
import { Item, ItemDocument } from '../items/schemas/item.schema';
import { CreateOrderDto, CreateOrderItemDto } from './dto/create-order.dto';
import { OrderFilterDto } from './dto/order-filter.dto';
import { OrderItem, OrderItemDocument } from './schemas/order-item.schema';
import { Order, OrderDocument, OrderStatus } from './schemas/order.schema';

const TAX_RATE = 0.1; // 10% tax rate

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    @InjectModel(OrderItem.name) private orderItemModel: Model<OrderItemDocument>,
    @InjectModel(Item.name) private itemModel: Model<ItemDocument>,
    private readonly orderEventsService: OrderEventsService,
  ) {}

  async createOrder(
    session: TableSession,
    dto: CreateOrderDto,
  ): Promise<OrderDocument> {
    // Validate items exist and are available
    const itemIds = dto.items.map((item) => new Types.ObjectId(item.item_id));
    const items = await this.itemModel.find({
      _id: { $in: itemIds },
      available: true,
    });

    if (items.length !== dto.items.length) {
      throw new BadRequestException(
        'One or more items are not available or do not exist',
      );
    }

    // Calculate totals
    const { subtotal, orderItems } = this.calculateOrderTotals(dto.items, items);
    const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
    const total = subtotal + tax;

    // Create order
    const order = new this.orderModel({
      table_number: session.tableNumber,
      session_id: session.sessionId,
      customer_name: dto.customer_name,
      customer_notes: dto.customer_notes,
      subtotal,
      tax,
      total,
      status: OrderStatus.PENDING,
    });

    const savedOrder = await order.save();

    // Create order items
    const orderItemDocs = orderItems.map(
      (item) =>
        new this.orderItemModel({
          order_id: savedOrder._id,
          item_id: item.item_id,
          name: item.name,
          quantity: item.quantity,
          unit_price: item.unit_price,
          total_price: item.total_price,
          notes: item.notes,
        }),
    );

    await this.orderItemModel.insertMany(orderItemDocs);

    // Emit event
    this.orderEventsService.emitOrderCreated({
      orderId: savedOrder._id.toString(),
      tableNumber: savedOrder.table_number,
      sessionId: savedOrder.session_id,
      total: savedOrder.total,
      status: savedOrder.status,
      placedAt: (savedOrder as any).placed_at,
    });

    return savedOrder;
  }

  private calculateOrderTotals(
    dtoItems: CreateOrderItemDto[],
    dbItems: ItemDocument[],
  ): {
    subtotal: number;
    orderItems: Array<{
      item_id: Types.ObjectId;
      name: string;
      quantity: number;
      unit_price: number;
      total_price: number;
      notes?: string;
    }>;
  } {
    const itemMap = new Map(dbItems.map((item) => [item._id.toString(), item]));

    const orderItems = dtoItems.map((dtoItem) => {
      const item = itemMap.get(dtoItem.item_id)!;
      const totalPrice = item.price * dtoItem.quantity;

      return {
        item_id: item._id,
        name: item.name,
        quantity: dtoItem.quantity,
        unit_price: item.price,
        total_price: totalPrice,
        notes: dtoItem.notes,
      };
    });

    const subtotal = orderItems.reduce((sum, item) => sum + item.total_price, 0);

    return { subtotal, orderItems };
  }

  async getOrderById(orderId: string): Promise<OrderDocument> {
    const order = await this.orderModel.findById(orderId);
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }

  async getOrderWithItems(
    orderId: string,
  ): Promise<{ order: OrderDocument; items: OrderItemDocument[] }> {
    const order = await this.getOrderById(orderId);
    const items = await this.orderItemModel.find({ order_id: order._id });
    return { order, items };
  }

  async getSessionOrders(sessionId: string): Promise<OrderDocument[]> {
    return this.orderModel.find({ session_id: sessionId }).sort({ placed_at: -1 });
  }

  async getAllOrders(filters?: OrderFilterDto): Promise<OrderDocument[]> {
    const query: Record<string, unknown> = {};

    if (filters?.table_number) {
      query.table_number = filters.table_number;
    }

    if (filters?.status) {
      query.status = filters.status;
    }

    if (filters?.active_only) {
      query.status = { $nin: [OrderStatus.DELIVERED, OrderStatus.CANCELLED] };
    }

    return this.orderModel.find(query).sort({ placed_at: -1 });
  }

  async getActiveOrders(): Promise<OrderDocument[]> {
    return this.orderModel
      .find({
        status: { $nin: [OrderStatus.DELIVERED, OrderStatus.CANCELLED] },
      })
      .sort({ placed_at: 1 });
  }

  async updateOrderStatus(
    orderId: string,
    newStatus: OrderStatus,
  ): Promise<OrderDocument> {
    const order = await this.getOrderById(orderId);
    const previousStatus = order.status;

    order.status = newStatus;
    await order.save();

    this.orderEventsService.emitOrderStatusChanged({
      orderId: order._id.toString(),
      tableNumber: order.table_number,
      sessionId: order.session_id,
      previousStatus,
      newStatus,
      updatedAt: new Date(),
    });

    return order;
  }
}
