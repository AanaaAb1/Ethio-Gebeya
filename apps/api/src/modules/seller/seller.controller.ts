import { Controller, Get, Post, Patch, Body, Param, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SellerService } from './seller.service';
import { CreateSellerProductDto } from './dto/create-seller-product.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { UpdateSellerOrderStatusDto } from './dto/update-order-status.dto';

@ApiTags('Seller Merchant Portal')
@Controller('seller')
export class SellerController {
  constructor(private readonly sellerService: SellerService) {}

  @Get('dashboard')
  @ApiOperation({ summary: 'Get merchant store metrics and sales history' })
  async getDashboard(@Req() req: any) {
    const userId = req.user?.id || 'mock-seller-user-id';
    return this.sellerService.getStoreMetrics(userId);
  }

  @Post('products')
  @ApiOperation({ summary: 'Add a new product listing to the vendor store' })
  async createProduct(@Req() req: any, @Body() dto: CreateSellerProductDto) {
    const userId = req.user?.id || 'mock-seller-user-id';
    return this.sellerService.createProduct(userId, dto);
  }

  @Patch('products/:id/stock')
  @ApiOperation({ summary: 'Update stock levels for a store product' })
  async updateStock(
    @Req() req: any,
    @Param('id') productId: string,
    @Body() dto: UpdateStockDto,
  ) {
    const userId = req.user?.id || 'mock-seller-user-id';
    return this.sellerService.updateProductStock(userId, productId, dto);
  }

  @Patch('orders/:id/status')
  @ApiOperation({ summary: 'Update fulfillment status of an order (PROCESSING, SHIPPED)' })
  async updateOrderStatus(
    @Req() req: any,
    @Param('id') orderId: string,
    @Body() dto: UpdateSellerOrderStatusDto,
  ) {
    const userId = req.user?.id || 'mock-seller-user-id';
    return this.sellerService.updateOrderStatus(userId, orderId, dto);
  }
}
