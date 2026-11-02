import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsNotEmpty, IsString, IsUrl } from 'class-validator';
import { PaymentMethod } from '@ethio-gebaya/database';

export class InitiatePaymentDto {
  @ApiProperty({ example: 'order-uuid' })
  @IsString()
  @IsNotEmpty()
  orderId: string;

  @ApiProperty({ enum: [PaymentMethod.TELEBIRR, PaymentMethod.CHAPA] })
  @IsIn([PaymentMethod.CHAPA, PaymentMethod.TELEBIRR])
  provider: PaymentMethod;

  @ApiProperty({ example: 'http://localhost:3000/orders/order-uuid' })
  @IsUrl({ require_tld: false })
  returnUrl: string;
}