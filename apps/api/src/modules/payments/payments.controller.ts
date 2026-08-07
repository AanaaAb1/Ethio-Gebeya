import { Controller, Post, Body, Get, Query, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { InitiatePaymentDto } from './dto/initiate-payment.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('Payment Engine')
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('initiate')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Initiate a payment via Chapa, Telebirr, or Cash on Delivery' })
  async initiatePayment(@Request() req: any, @Body() dto: InitiatePaymentDto) {
    return this.paymentsService.initiate(req.user.sub, dto);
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
