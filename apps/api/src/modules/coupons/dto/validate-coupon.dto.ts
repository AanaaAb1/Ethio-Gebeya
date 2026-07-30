import { IsNotEmpty, IsString, IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ValidateCouponDto {
  @ApiProperty({ example: 'ETHIO2026', description: 'Coupon promo code' })
  @IsString()
  @IsNotEmpty()
  code: string;

  @ApiProperty({ example: 1200, description: 'Order subtotal in ETB' })
  @IsNumber()
  @Min(0)
  orderSubtotal: number;
}
