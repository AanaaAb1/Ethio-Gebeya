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

  getProviderAvailability() {
    const chapaSecret = process.env.CHAPA_SECRET_KEY;
    return {
      CHAPA: Boolean(chapaSecret && chapaSecret.length >= 32 && !/placeholder/i.test(chapaSecret)),
      TELEBIRR: false,
    };
  }

  async initiate(buyerId: string, dto: InitiatePaymentDto): Promise<PaymentInitiationResult> {
    const allowedReturnOrigin = new URL(process.env.WEB_URL || 'http://localhost:3000').origin;
    if (new URL(dto.returnUrl).origin !== allowedReturnOrigin) {
      throw new BadRequestException('Payment return URL must belong to this marketplace');
    }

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
    if (order.status === 'CANCELLED' || order.status === 'REFUNDED') {
      throw new BadRequestException('This order is not eligible for payment');
    }
    if (order.payments.some((payment) => payment.status === 'SUCCESSFUL')) {
      throw new BadRequestException('This order has already been paid');
    }
    if (order.payments.some((payment) => payment.status === 'PENDING' || payment.status === 'PROCESSING')) {
      throw new BadRequestException('A payment is already in progress for this order');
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

  async verify(
    transactionRef: string,
    providerName: string,
    actor: { sub: string; role: string },
  ) {
    const payment = await prisma.payment.findUnique({
      where: { transactionRef },
      include: { order: { select: { buyerId: true } } },
    });
    if (!payment) throw new NotFoundException('Payment transaction not found');
    const isAdmin = actor.role === 'ADMIN' || actor.role === 'SUPER_ADMIN';
    if (payment.order.buyerId !== actor.sub && !isAdmin) {
      throw new ForbiddenException('You cannot verify this payment');
    }
    if (payment.provider !== providerName.toUpperCase()) {
      throw new BadRequestException('Payment provider does not match this transaction');
    }

    const provider = this.providers.get(providerName.toUpperCase());
    if (!provider) {
      throw new BadRequestException(`Unsupported payment provider '${providerName}'`);
    }

    const verificationResult = await provider.verifyPayment(transactionRef);
    const isAmountValid = verificationResult.amount === payment.amount;
    const isCurrencyValid = verificationResult.currency?.toUpperCase() === 'ETB';
    const isSuccessful =
      verificationResult.status === 'SUCCESSFUL' && isAmountValid && isCurrencyValid;

    await prisma.$transaction([
      prisma.payment.update({
        where: { transactionRef },
        data: {
          status: isSuccessful ? 'SUCCESSFUL' : 'FAILED',
          gatewayResponse: verificationResult.rawResponse,
        },
      }),
      ...(isSuccessful
        ? [prisma.order.update({ where: { id: payment.orderId }, data: { status: 'CONFIRMED' } })]
        : []),
    ]);

    return {
      transactionRef,
      provider: payment.provider,
      status: isSuccessful ? 'SUCCESSFUL' : 'FAILED',
    };
  }
}
