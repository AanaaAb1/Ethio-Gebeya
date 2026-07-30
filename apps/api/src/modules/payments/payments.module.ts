import { Module } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';
import { ChapaPaymentProvider } from './providers/chapa.provider';
import { TelebirrPaymentProvider } from './providers/telebirr.provider';

@Module({
  controllers: [PaymentsController],
  providers: [
    PaymentsService,
    ChapaPaymentProvider,
    TelebirrPaymentProvider,
  ],
  exports: [PaymentsService],
})
export class PaymentsModule {}
