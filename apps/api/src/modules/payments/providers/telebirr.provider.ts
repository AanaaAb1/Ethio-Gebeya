import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { IPaymentProvider } from '../interfaces/payment-provider.interface';
import { InitiatePaymentDto } from '@ethio-gebaya/shared-types';

@Injectable()
export class TelebirrPaymentProvider implements IPaymentProvider {
  readonly providerName = 'TELEBIRR';

  async initiatePayment(_dto: InitiatePaymentDto): Promise<never> {
    throw new ServiceUnavailableException(
      'Telebirr checkout is unavailable until the official merchant integration is configured',
    );
  }

  async verifyPayment(_transactionRef: string): Promise<never> {
    throw new ServiceUnavailableException(
      'Telebirr verification is unavailable until the official merchant integration is configured',
    );
  }
}
