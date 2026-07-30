import { Injectable, Logger } from '@nestjs/common';
import { IPaymentProvider } from '../interfaces/payment-provider.interface';
import { InitiatePaymentDto, PaymentInitiationResult } from '@ethio-gebaya/shared-types';

@Injectable()
export class TelebirrPaymentProvider implements IPaymentProvider {
  readonly providerName = 'TELEBIRR';
  private readonly logger = new Logger(TelebirrPaymentProvider.name);

  async initiatePayment(dto: InitiatePaymentDto): Promise<PaymentInitiationResult> {
    const txRef = `TB-TX-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    this.logger.log(`[Telebirr Direct Integration] Initiating payment for Order ${dto.orderId} - Amount: ETB ${dto.amount}`);

    // In production, encrypt payload with Telebirr RSA Public key & post to Telebirr H5 pay URL
    const checkoutUrl = `https://telebirr.ethiopaim.et/h5/pay?outTradeNo=${txRef}`;

    return {
      transactionRef: txRef,
      checkoutUrl,
      provider: this.providerName,
      status: 'PENDING',
      instructions: 'Open Telebirr App or approve USSD payload to complete payment.',
    };
  }

  async verifyPayment(transactionRef: string): Promise<{ status: string; rawResponse: any }> {
    this.logger.log(`[Telebirr] Verifying transaction reference: ${transactionRef}`);
    return {
      status: 'SUCCESSFUL',
      rawResponse: { outTradeNo: transactionRef, status: 'SUCCESS' },
    };
  }
}
