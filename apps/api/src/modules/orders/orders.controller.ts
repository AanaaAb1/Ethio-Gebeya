import { Controller, Post, Get, Patch, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '@ethio-gebaya/database';

@ApiTags('Orders & Multi-Vendor Fulfillment')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.BUYER)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Place a new multi-vendor marketplace order with Ethiopian address' })
  async create(@Request() req: any, @Body() dto: CreateOrderDto): Promise<any> {
    return this.ordersService.createOrder(req.user.sub, dto);
  }

  @Get('my-orders')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current user order history' })
  async findMyOrders(@Request() req: any): Promise<any> {
    return this.ordersService.findUserOrders(req.user.sub);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get order details, items, address, and live timeline status' })
  async findOne(@Request() req: any, @Param('id') id: string): Promise<any> {
    return this.ordersService.findOrderById(id, req.user);
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SELLER, Role.LOGISTICS, Role.ADMIN, Role.SUPER_ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update order fulfillment status (Sellers & Logistics Agents)' })
  async updateStatus(@Request() req: any, @Param('id') id: string, @Body() dto: UpdateOrderStatusDto): Promise<any> {
    return this.ordersService.updateOrderStatus(id, dto, req.user);
  }
}
