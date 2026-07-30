import { Controller, Get, Patch, Param, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse as SwaggerResponse } from '@nestjs/swagger';
import { AdminService } from './admin.service';
import { StoreStatus } from '@ethio-gebaya/database';

@ApiTags('Super Admin & Governance')
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('stores')
  @ApiOperation({ summary: 'Get all merchant stores for governance inspection' })
  async getAllStores(): Promise<any> {
    return this.adminService.getAllStores();
  }

  @Patch('stores/:id/status')
  @ApiOperation({ summary: 'Update merchant store verification status (e.g. approve TIN)' })
  async updateStoreStatus(
    @Param('id') storeId: string,
    @Body('status') status: StoreStatus
  ): Promise<any> {
    return this.adminService.updateStoreStatus(storeId, status);
  }

  @Get('analytics')
  @ApiOperation({ summary: 'Get overall platform GMV, order volume, and store analytics' })
  async getPlatformAnalytics(): Promise<any> {
    return this.adminService.getPlatformAnalytics();
  }

  @Get('payouts/:storeId')
  @ApiOperation({ summary: 'Calculate merchant net payout balance after platform commission' })
  async getStorePayoutDetails(@Param('storeId') storeId: string): Promise<any> {
    return this.adminService.getStorePayoutDetails(storeId);
  }
}
