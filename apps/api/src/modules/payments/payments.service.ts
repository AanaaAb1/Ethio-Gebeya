import { Injectable, BadRequestException, Logger, NotFoundException, ForbiddenException } from '@nestjs/common';
import { prisma } from '@ethio-gebaya/database';
import { IPaymentProvider } from './interfaces/payment-provider.interface';
import { ChapaPaymentProvider } from './providers/chapa.provider';
import { TelebirrPaymentProvider } from './providers/telebirr.provider';
import { InitiatePaymentDto as ProviderPaymentDto, PaymentInitiationResult } from '@ethio-gebaya/shared-types';
import { InitiatePaymentDto } from './dto/initiate-payment.dto';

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

  async initiate(buyerId: string, dto: InitiatePaymentDto): Promise<PaymentInitiationResult> {
    const provider = this.providers.get(dto.provider.toUpperCase());
    if (!provider) {
      throw new BadRequestException(`Unsupported payment provider '${dto.provider}'`);
    }

    const order = await prisma.order.findUnique({
      where: { id: dto.orderId },
      include: { buyer: true, payments: true },
    });
    if (!order) throw new NotFoundException('Order not found');
    if (order.buyerId !== buyerId) throw new ForbiddenException('You cannot pay for this order');
    if (order.payments.some((payment) => payment.status === 'SUCCESSFUL')) {
      throw new BadRequestException('This order has already been paid');
    }

    const providerDto: ProviderPaymentDto = {
      orderId: order.id,
      amount: order.totalAmount,
      provider: dto.provider as ProviderPaymentDto['provider'],
      customerEmail: order.buyer.email,
      customerName: order.buyer.fullName,
      phoneNumber: order.buyer.phoneNumber || undefined,
      returnUrl: dto.returnUrl,
    };
    const result = await provider.initiatePayment(providerDto);

    // Save payment record in DB
    await prisma.payment.create({
      data: {
        orderId: dto.orderId,
        transactionRef: result.transactionRef,
        provider: dto.provider as any,
        amount: order.totalAmount,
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
    const payment = await prisma.payment.findUnique({ where: { transactionRef } });
    if (!payment) throw new NotFoundException('Payment transaction not found');

    await prisma.$transaction([
      prisma.payment.update({
        where: { transactionRef },
        data: {
          status: verificationResult.status === 'SUCCESSFUL' ? 'SUCCESSFUL' : 'FAILED',
          gatewayResponse: verificationResult.rawResponse,
        },
      }),
      ...(verificationResult.status === 'SUCCESSFUL'
        ? [prisma.order.update({ where: { id: payment.orderId }, data: { status: 'CONFIRMED' } })]
        : []),
    ]);

    return verificationResult;
  }
}
