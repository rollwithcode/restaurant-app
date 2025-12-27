import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  WsException,
} from '@nestjs/websockets';
import { Logger, OnModuleInit } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { TokenService } from '../auth/services/token.service';
import { OrderEventsService } from '../events/order-events.service';
import {
  OrderCreatedEvent,
  OrderStatusChangedEvent,
} from '../events/interfaces/order-events.interface';

@WebSocketGateway({
  namespace: '/orders',
  cors: {
    origin: '*',
  },
})
export class OrdersGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect, OnModuleInit
{
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(OrdersGateway.name);

  constructor(
    private readonly tokenService: TokenService,
    private readonly orderEventsService: OrderEventsService,
  ) {}

  onModuleInit() {
    // Subscribe to order events
    this.orderEventsService.onOrderCreated((event) => {
      this.handleOrderCreatedEvent(event);
    });

    this.orderEventsService.onOrderStatusChanged((event) => {
      this.handleOrderStatusChangedEvent(event);
    });
  }

  afterInit() {
    this.logger.log('Orders WebSocket Gateway initialized');
  }

  async handleConnection(client: Socket) {
    try {
      const token =
        (client.handshake.auth?.token as string) ||
        (client.handshake.query?.token as string);
      const role = client.handshake.query?.role as string;

      if (role === 'staff') {
        await this.handleStaffConnection(client);
      } else if (token) {
        await this.handleCustomerConnection(client, token);
      } else {
        this.logger.warn(`Client ${client.id} connected without auth`);
      }
    } catch (error) {
      this.logger.error(`Connection error: ${error.message}`);
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    const session = client.data?.session;
    if (session) {
      this.logger.log(
        `Customer disconnected: Table ${session.tableNumber}, Socket ${client.id}`,
      );
    } else if (client.data?.role === 'staff') {
      this.logger.log(`Staff member disconnected: Socket ${client.id}`);
    }
  }

  private async handleCustomerConnection(client: Socket, token: string) {
    const session = this.tokenService.validateToken(token);
    if (!session) {
      throw new WsException('Invalid or expired session');
    }

    client.data.session = session;
    client.data.role = 'customer';

    // Join table-specific room
    const tableRoom = `table:${session.tableNumber}`;
    await client.join(tableRoom);

    // Join session-specific room
    const sessionRoom = `session:${session.sessionId}`;
    await client.join(sessionRoom);

    this.logger.log(
      `Customer connected: Table ${session.tableNumber}, Session ${session.sessionId}`,
    );

    client.emit('connected', {
      tableNumber: session.tableNumber,
      sessionId: session.sessionId,
    });
  }

  private async handleStaffConnection(client: Socket) {
    client.data.role = 'staff';
    await client.join('staff');
    this.logger.log(`Staff member connected: Socket ${client.id}`);
    client.emit('connected', { role: 'staff' });
  }

  @SubscribeMessage('subscribe-table')
  async handleSubscribeTable(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { tableNumber: number },
  ) {
    const tableRoom = `table:${data.tableNumber}`;
    await client.join(tableRoom);
    return { event: 'subscribed', data: { room: tableRoom } };
  }

  @SubscribeMessage('subscribe-staff')
  async handleSubscribeStaff(@ConnectedSocket() client: Socket) {
    await client.join('staff');
    client.data.role = 'staff';
    return { event: 'subscribed', data: { room: 'staff' } };
  }

  @SubscribeMessage('unsubscribe')
  async handleUnsubscribe(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { room: string },
  ) {
    await client.leave(data.room);
    return { event: 'unsubscribed', data: { room: data.room } };
  }

  // Event handlers
  private handleOrderCreatedEvent(event: OrderCreatedEvent) {
    // Notify staff
    this.server.to('staff').emit('order:created', event);

    // Notify table
    this.server.to(`table:${event.tableNumber}`).emit('order:confirmed', event);

    this.logger.log(
      `Order created event broadcast: Order ${event.orderId}, Table ${event.tableNumber}`,
    );
  }

  private handleOrderStatusChangedEvent(event: OrderStatusChangedEvent) {
    // Notify staff
    this.server.to('staff').emit('order:status-changed', event);

    // Notify table
    this.server
      .to(`table:${event.tableNumber}`)
      .emit('order:status-changed', event);

    this.logger.log(
      `Order status changed: Order ${event.orderId}, ${event.previousStatus} -> ${event.newStatus}`,
    );
  }

  // Public methods for manual emission if needed
  emitToStaff(event: string, data: any) {
    this.server.to('staff').emit(event, data);
  }

  emitToTable(tableNumber: number, event: string, data: any) {
    this.server.to(`table:${tableNumber}`).emit(event, data);
  }

  emitToSession(sessionId: string, event: string, data: any) {
    this.server.to(`session:${sessionId}`).emit(event, data);
  }
}
