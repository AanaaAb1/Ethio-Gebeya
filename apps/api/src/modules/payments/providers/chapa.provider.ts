import { BadGatewayException, Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { IPaymentProvider } from '../interfaces/payment-provider.interface';
import { InitiatePaymentDto, PaymentInitiationResult } from '@ethio-gebaya/shared-types';
import { randomUUID } from 'crypto';

@Injectable()
export class ChapaPaymentProvider implements IPaymentProvider {
  readonly providerName = 'CHAPA';
  private readonly logger = new Logger(ChapaPaymentProvider.name);
  private readonly apiUrl = 'https://api.chapa.co/v1';

  async initiatePayment(dto: InitiatePaymentDto): Promise<PaymentInitiationResult> {
    const secretKey = this.getSecretKey();
    const transactionRef = `EG-${randomUUID()}`;
    const [firstName, ...lastName] = dto.customerName.trim().split(/\s+/);
    const response = await fetch(`${this.apiUrl}/transaction/initialize`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: dto.amount.toFixed(2),
        currency: 'ETB',
        email: dto.customerEmail,
        first_name: firstName,
        last_name: lastName.join(' ') || firstName,
        phone_number: dto.phoneNumber,
        tx_ref: transactionRef,
        return_url: dto.returnUrl,
        customization: {
          title: 'Ethio Gebeya',
          description: `Order ${dto.orderId}`,
        },
      }),
    });

    const result = await response.json();
    let isSecureCheckoutUrl = false;
    if (typeof result?.data?.checkout_url === 'string') {
      try {
        isSecureCheckoutUrl = new URL(result.data.checkout_url).protocol === 'https:';
      } catch {
        isSecureCheckoutUrl = false;
      }
    }
    if (
      !response.ok ||
      result?.status !== 'success' ||
      result?.data?.tx_ref !== transactionRef ||
      typeof result?.data?.checkout_url !== 'string' ||
      !isSecureCheckoutUrl
    ) {
      this.logger.error(`Chapa initialization failed with HTTP ${response.status}`);
      throw new BadGatewayException('Chapa could not initialize this payment');
    }

    this.logger.log(`Initialized Chapa payment for order ${dto.orderId}`);
    return {
      transactionRef,
      checkoutUrl: result.data.checkout_url,
      provider: this.providerName,
      status: 'PENDING',
      instructions: 'Complete payment on the Chapa hosted checkout page.',
    };
  }

  async verifyPayment(transactionRef: string): Promise<{ status: string; amount?: number; currency?: string; rawResponse: any }> {
    const secretKey = this.getSecretKey();
    const response = await fetch(
      `${this.apiUrl}/transaction/verify/${encodeURIComponent(transactionRef)}`,
      { headers: { Authorization: `Bearer ${secretKey}` } },
    );
    const result = await response.json();
    const transaction = result?.data;

    if (!response.ok || result?.status !== 'success' || !transaction) {
      this.logger.error(`Chapa verification failed with HTTP ${response.status}`);
      throw new BadGatewayException('Chapa could not verify this payment');
    }

    return {
      status: transaction.status === 'success' ? 'SUCCESSFUL' : 'FAILED',
      amount: Number(transaction.amount),
      currency: transaction.currency,
      rawResponse: result,
    };
  }

  private getSecretKey(): string {
    const secretKey = process.env.CHAPA_SECRET_KEY;
    if (!secretKey || secretKey.length < 32 || /placeholder/i.test(secretKey)) {
      throw new ServiceUnavailableException('Chapa payments are not configured');
    }
    return secretKey;
  }
}
