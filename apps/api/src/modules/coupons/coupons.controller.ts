import { Controller, Post, Get, Patch, Body, Param, ParseBoolPipe, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse as SwaggerResponse } from '@nestjs/swagger';
import { CouponsService } from './coupons.service';
import { CreateCouponDto } from './dto/create-coupon.dto';
import { ValidateCouponDto } from './dto/validate-coupon.dto';

@ApiTags('Promotions & Coupons')
@Controller('coupons')
export class CouponsController {
  constructor(private readonly couponsService: CouponsService) {}

  @Post()
  @ApiOperation({ summary: 'Create new promotional coupon code (Admin)' })
  @SwaggerResponse({ status: 201, description: 'Coupon created successfully' })
  async createCoupon(@Body() dto: CreateCouponDto): Promise<any> {
    return this.couponsService.createCoupon(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all promotional coupon codes' })
  async getAllCoupons(): Promise<any> {
    return this.couponsService.getAllCoupons();
  }

  @Post('validate')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Validate coupon code during checkout' })
  async validateCoupon(@Body() dto: ValidateCouponDto): Promise<any> {
    return this.couponsService.validateCoupon(dto);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Toggle coupon active status' })
  async toggleStatus(
    @Param('id') id: string,
    @Body('isActive', ParseBoolPipe) isActive: boolean
  ): Promise<any> {
    return this.couponsService.toggleCouponStatus(id, isActive);
  }
}
