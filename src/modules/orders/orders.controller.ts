import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { Admin } from 'src/shared/decorators/admin.decorator';
import { Public } from '../auth/decorators/public.decorator';
import { CurrentTableSession } from '../auth/decorators/table-session.decorator';
import { TableAuthGuard } from '../auth/guards/table-auth.guard';
import type { TableSession } from '../auth/interfaces/table-session.interface';
import {
  ApiResponseWithArrayModel,
  ApiResponseWithModel,
  ApiResponseNoModel,
} from 'src/shared/decorators/api-response.decorator';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderFilterDto } from './dto/order-filter.dto';
import {
  CreateOrderResponseDto,
  OrderResponseDto,
  OrderWithItemsResponseDto,
  UpdateOrderStatusResponseDto,
} from './dto/order-response.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { OrdersService } from './orders.service';

@ApiTags('Orders')
@Controller('orders')
@UseGuards(TableAuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  // ==================== Customer endpoints (requires table session token) ====================

  @Post()
  @ApiBearerAuth('table-token')
  @ApiOperation({
    summary: 'Create order',
    description:
      'Place a new order. Requires valid table session token from QR code.',
  })
  @ApiBody({ type: CreateOrderDto })
  @ApiResponseWithModel(CreateOrderResponseDto, 201, 'Order placed successfully')
  @ApiResponseNoModel(400, 'One or more items are not available')
  @ApiResponseNoModel(401, 'Invalid or expired session')
  async createOrder(
    @CurrentTableSession() session: TableSession,
    @Body() dto: CreateOrderDto,
  ) {
    const order = await this.ordersService.createOrder(session, dto);
    return {
      message: 'Order placed successfully',
      data: order,
    };
  }

  @Get('session')
  @ApiBearerAuth('table-token')
  @ApiOperation({
    summary: 'Get session orders',
    description: 'Get all orders placed in the current session',
  })
  @ApiResponseWithArrayModel(OrderResponseDto, 200, 'Session orders retrieved')
  @ApiResponseNoModel(401, 'Invalid or expired session')
  async getSessionOrders(@CurrentTableSession() session: TableSession) {
    const orders = await this.ordersService.getSessionOrders(session.sessionId);
    return orders;
  }

  @Get(':id')
  @ApiBearerAuth('table-token')
  @ApiOperation({
    summary: 'Get order details',
    description: 'Get detailed information about a specific order including items',
  })
  @ApiParam({ name: 'id', example: '507f1f77bcf86cd799439011' })
  @ApiResponseWithModel(OrderWithItemsResponseDto, 200, 'Order details retrieved')
  @ApiResponseNoModel(401, 'Invalid or expired session')
  @ApiResponseNoModel(404, 'Order not found')
  async getOrder(@Param('id') id: string) {
    const { order, items } = await this.ordersService.getOrderWithItems(id);
    return { order, items };
  }

  // ==================== Staff/Admin endpoints ====================

  @Public()
  @Get()
  @Admin()
  @ApiOperation({
    summary: 'Get all orders',
    description: 'Get all orders with optional filtering (Admin endpoint)',
  })
  @ApiResponseWithArrayModel(OrderResponseDto, 200, 'Orders retrieved')
  async getAllOrders(@Query() filters: OrderFilterDto) {
    return this.ordersService.getAllOrders(filters);
  }

  @Public()
  @Get('active/list')
  @Admin()
  @ApiOperation({
    summary: 'Get active orders',
    description:
      'Get all active orders (not delivered or cancelled) for staff dashboard (Admin endpoint)',
  })
  @ApiResponseWithArrayModel(OrderResponseDto, 200, 'Active orders retrieved')
  async getActiveOrders() {
    return this.ordersService.getActiveOrders();
  }

  @Public()
  @Patch(':id/status')
  @Admin()
  @ApiOperation({
    summary: 'Update order status',
    description: 'Update the status of an order (Admin endpoint)',
  })
  @ApiParam({ name: 'id', example: '507f1f77bcf86cd799439011' })
  @ApiBody({ type: UpdateOrderStatusDto })
  @ApiResponseWithModel(UpdateOrderStatusResponseDto, 200, 'Order status updated')
  @ApiResponseNoModel(404, 'Order not found')
  async updateOrderStatus(
    @Param('id') id: string,
    @Body() dto: UpdateOrderStatusDto,
  ) {
    const order = await this.ordersService.updateOrderStatus(id, dto.status);
    return {
      message: 'Order status updated',
      data: order,
    };
  }
}
