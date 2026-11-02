import { InitiatePaymentDto, PaymentInitiationResult } from '@ethio-gebaya/shared-types';

export interface IPaymentProvider {
  readonly providerName: string;
  initiatePayment(dto: InitiatePaymentDto): Promise<PaymentInitiationResult>;
  verifyPayment(transactionRef: string): Promise<{
    status: string;
    amount?: number;
    currency?: string;
    rawResponse: any;
  }>;
}
