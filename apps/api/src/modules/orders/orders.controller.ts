import { Controller, Post, Get, Patch, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';

@ApiTags('Orders & Multi-Vendor Fulfillment')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ApiOperation({ summary: 'Place a new multi-vendor marketplace order with Ethiopian address' })
  async create(@Request() req: any, @Body() dto: CreateOrderDto): Promise<any> {
    const buyerId = req.user?.sub || 'buyer-demo-id';
    return this.ordersService.createOrder(buyerId, dto);
  }

  @Get('my-orders')
  @ApiOperation({ summary: 'Get current user order history' })
  async findMyOrders(@Request() req: any): Promise<any> {
    const buyerId = req.user?.sub || 'buyer-demo-id';
    return this.ordersService.findUserOrders(buyerId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get order details, items, address, and live timeline status' })
  async findOne(@Param('id') id: string): Promise<any> {
    return this.ordersService.findOrderById(id);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update order fulfillment status (Sellers & Logistics Agents)' })
  async updateStatus(@Param('id') id: string, @Body() dto: UpdateOrderStatusDto): Promise<any> {
    return this.ordersService.updateOrderStatus(id, dto);
  }
}
