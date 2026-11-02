import { Controller, Post, Body, Get, Query, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { InitiatePaymentDto } from './dto/initiate-payment.dto';
import { VerifyPaymentDto } from './dto/verify-payment.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('Payment Engine')
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Get('providers')
  @ApiOperation({ summary: 'Get payment provider availability without exposing credentials' })
  getProviderAvailability() {
    return this.paymentsService.getProviderAvailability();
  }

  @Post('initiate')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Initiate a supported online payment provider checkout' })
  async initiatePayment(@Request() req: any, @Body() dto: InitiatePaymentDto) {
    return this.paymentsService.initiate(req.user.sub, dto);
  }

  @Get('verify')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Verify payment status directly with the payment provider' })
  async verifyPayment(@Request() req: any, @Query() query: VerifyPaymentDto) {
    return this.paymentsService.verify(query.txRef, query.provider, req.user);
  }
}
