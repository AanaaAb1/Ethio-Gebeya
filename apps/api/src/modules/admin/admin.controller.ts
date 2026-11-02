import { Controller, Get, Patch, Param, Body, Post, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse as SwaggerResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AdminService } from './admin.service';
import { Role, StoreStatus } from '@ethio-gebaya/database';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CreateSellerAccountDto } from './dto/create-seller-account.dto';
import { UpdateStoreStatusDto } from './dto/update-store-status.dto';

@ApiTags('Super Admin & Governance')
@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN, Role.SUPER_ADMIN)
@ApiBearerAuth()
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('stores')
  @ApiOperation({ summary: 'Get all merchant stores for governance inspection' })
  async getAllStores(): Promise<any> {
    return this.adminService.getAllStores();
  }

  @Post('sellers')
  @ApiOperation({ summary: 'Create a seller account and pending store' })
  @SwaggerResponse({ status: 201, description: 'Seller created with a one-time temporary password' })
  async createSeller(@Request() req: any, @Body() dto: CreateSellerAccountDto): Promise<any> {
    return this.adminService.createSellerAccount(dto, req.user.sub);
  }

  @Patch('stores/:id/status')
  @ApiOperation({ summary: 'Update merchant store verification status (e.g. approve TIN)' })
  async updateStoreStatus(
    @Param('id') storeId: string,
    @Body() dto: UpdateStoreStatusDto,
    @Request() req: any,
  ): Promise<any> {
    return this.adminService.updateStoreStatus(storeId, dto.status, req.user.sub);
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
