import { Injectable, BadRequestException, Logger } from '@nestjs/common';
import { prisma } from '@ethio-gebaya/database';
import { IPaymentProvider } from './interfaces/payment-provider.interface';
import { ChapaPaymentProvider } from './providers/chapa.provider';
import { TelebirrPaymentProvider } from './providers/telebirr.provider';
import { InitiatePaymentDto, PaymentInitiationResult } from '@ethio-gebaya/shared-types';

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);
  private providers: Map<string, IPaymentProvider> = new Map();

  constructor(
    private readonly chapaProvider: ChapaPaymentProvider,
    private readonly telebirrProvider: TelebirrPaymentProvider,
  ) {
    this.registerProvider(chapaProvider);
    this.registerProvider(telebirrProvider);
  }

  private registerProvider(provider: IPaymentProvider) {
    this.providers.set(provider.providerName.toUpperCase(), provider);
  }

  async initiate(dto: InitiatePaymentDto): Promise<PaymentInitiationResult> {
    const provider = this.providers.get(dto.provider.toUpperCase());
    if (!provider) {
      throw new BadRequestException(`Unsupported payment provider '${dto.provider}'`);
    }

    const result = await provider.initiatePayment(dto);

    // Save payment record in DB
    await prisma.payment.create({
      data: {
        orderId: dto.orderId,
        transactionRef: result.transactionRef,
        provider: dto.provider as any,
        amount: dto.amount,
        status: 'PENDING',
        gatewayResponse: result as any,
      },
    });

    return result;
  }

  async verify(transactionRef: string, providerName: string) {
    const provider = this.providers.get(providerName.toUpperCase());
    if (!provider) {
      throw new BadRequestException(`Unsupported payment provider '${providerName}'`);
    }

    const verificationResult = await provider.verifyPayment(transactionRef);

    // Update payment record in database
    await prisma.payment.updateMany({
      where: { transactionRef },
      data: {
        status: verificationResult.status === 'SUCCESSFUL' ? 'SUCCESSFUL' : 'FAILED',
        gatewayResponse: verificationResult.rawResponse,
      },
    });

    return verificationResult;
  }
}
