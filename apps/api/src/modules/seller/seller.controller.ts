import { Controller, Get, Post, Patch, Body, Param, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { SellerService } from './seller.service';
import { CreateSellerProductDto } from './dto/create-seller-product.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { UpdateSellerOrderStatusDto } from './dto/update-order-status.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '@ethio-gebaya/database';

@ApiTags('Seller Merchant Portal')
@Controller('seller')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.SELLER)
@ApiBearerAuth()
export class SellerController {
  constructor(private readonly sellerService: SellerService) {}

  @Get('dashboard')
  @ApiOperation({ summary: 'Get merchant store metrics and sales history' })
  async getDashboard(@Req() req: any) {
    return this.sellerService.getStoreMetrics(req.user.sub);
  }

  @Post('products')
  @ApiOperation({ summary: 'Add a new product listing to the vendor store' })
  async createProduct(@Req() req: any, @Body() dto: CreateSellerProductDto) {
    return this.sellerService.createProduct(req.user.sub, dto);
  }

  @Patch('products/:id/stock')
  @ApiOperation({ summary: 'Update stock levels for a store product' })
  async updateStock(
    @Req() req: any,
    @Param('id') productId: string,
    @Body() dto: UpdateStockDto,
  ) {
    return this.sellerService.updateProductStock(req.user.sub, productId, dto);
  }

  @Patch('orders/:id/status')
  @ApiOperation({ summary: 'Update fulfillment status of an order (PROCESSING, SHIPPED)' })
  async updateOrderStatus(
    @Req() req: any,
    @Param('id') orderId: string,
    @Body() dto: UpdateSellerOrderStatusDto,
  ) {
    return this.sellerService.updateOrderStatus(req.user.sub, orderId, dto);
  }
}
