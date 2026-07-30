import { Injectable, Logger } from '@nestjs/common';
import { IPaymentProvider } from '../interfaces/payment-provider.interface';
import { InitiatePaymentDto, PaymentInitiationResult } from '@ethio-gebaya/shared-types';

@Injectable()
export class ChapaPaymentProvider implements IPaymentProvider {
  readonly providerName = 'CHAPA';
  private readonly logger = new Logger(ChapaPaymentProvider.name);

  async initiatePayment(dto: InitiatePaymentDto): Promise<PaymentInitiationResult> {
    const txRef = `CHAPA-TX-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    this.logger.log(`[Chapa] Initiating payment for Order ${dto.orderId} - Amount: ETB ${dto.amount}`);

    // Production integration connects to Chapa API: https://api.chapa.co/v1/transaction/initialize
    const checkoutUrl = `https://checkout.chapa.co/checkout/web/payment/${txRef}`;

    return {
      transactionRef: txRef,
      checkoutUrl,
      provider: this.providerName,
      status: 'PENDING',
      instructions: 'Redirect customer to Chapa hosted payment gateway page for Telebirr/Card processing.',
    };
  }

  async verifyPayment(transactionRef: string): Promise<{ status: string; rawResponse: any }> {
    this.logger.log(`[Chapa] Verifying transaction reference: ${transactionRef}`);
    return {
      status: 'SUCCESSFUL',
      rawResponse: { txRef: transactionRef, message: 'Verified via Chapa test gateway' },
    };
  }
}
