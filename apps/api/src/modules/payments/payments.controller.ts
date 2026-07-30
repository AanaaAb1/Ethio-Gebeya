import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { InitiatePaymentDto } from '@ethio-gebaya/shared-types';

@ApiTags('Payment Engine')
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('initiate')
  @ApiOperation({ summary: 'Initiate a payment via Chapa, Telebirr, or Cash on Delivery' })
  async initiatePayment(@Body() dto: InitiatePaymentDto) {
    return this.paymentsService.initiate(dto);
  }

  @Get('verify')
  @ApiOperation({ summary: 'Verify payment status from payment gateway webhook/callback' })
  async verifyPayment(
    @Query('txRef') txRef: string,
    @Query('provider') provider: string,
  ) {
    return this.paymentsService.verify(txRef, provider);
  }
}
