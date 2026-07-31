import { Controller, Get, Patch, Param, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { LogisticsService } from './logistics.service';
import { UpdateShipmentStatusDto } from './dto/update-shipment-status.dto';

@ApiTags('Logistics Fleet & Dispatch')
@Controller('logistics')
export class LogisticsController {
  constructor(private readonly logisticsService: LogisticsService) {}

  @Get('shipments')
  @ApiOperation({ summary: 'Get active shipments requiring courier pickup or delivery' })
  async getActiveShipments() {
    return this.logisticsService.getActiveShipments();
  }

  @Get('metrics')
  @ApiOperation({ summary: 'Get fleet delivery performance metrics' })
  async getDeliveryMetrics() {
    return this.logisticsService.getDeliveryMetrics();
  }

  @Patch('shipments/:id/status')
  @ApiOperation({ summary: 'Update delivery shipment status (SHIPPED, DELIVERED)' })
  async updateShipmentStatus(
    @Param('id') orderId: string,
    @Body() dto: UpdateShipmentStatusDto,
  ) {
    return this.logisticsService.updateShipmentStatus(orderId, dto);
  }
}
