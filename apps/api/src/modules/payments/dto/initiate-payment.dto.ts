import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString, IsUrl } from 'class-validator';
import { PaymentMethod } from '@ethio-gebaya/database';

export class InitiatePaymentDto {
  @ApiProperty({ example: 'order-uuid' })
  @IsString()
  @IsNotEmpty()
  orderId: string;

  @ApiProperty({ enum: [PaymentMethod.TELEBIRR, PaymentMethod.CHAPA] })
  @IsEnum(PaymentMethod)
  provider: PaymentMethod;

  @ApiProperty({ example: 'http://localhost:3000/orders/order-uuid' })
  @IsUrl({ require_tld: false })
  returnUrl: string;
}