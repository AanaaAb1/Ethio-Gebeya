import { IsNotEmpty, IsString, IsNumber, IsOptional, IsBoolean, Min, Max, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCouponDto {
  @ApiProperty({ example: 'ETHIO2026', description: 'Unique coupon promo code' })
  @IsString()
  @IsNotEmpty()
  code: string;

  @ApiProperty({ example: 10, description: 'Percentage discount (e.g. 10%)', required: false })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(100)
  discountPct?: number;

  @ApiProperty({ example: 150, description: 'Flat ETB discount amount', required: false })
  @IsOptional()
  @IsNumber()
  @Min(1)
  discountFlat?: number;

  @ApiProperty({ example: 500, description: 'Minimum order amount in ETB to apply coupon', default: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  minOrderAmt?: number;

  @ApiProperty({ example: '2026-01-01T00:00:00.000Z', description: 'Coupon start date' })
  @IsDateString()
  validFrom: string;

  @ApiProperty({ example: '2026-12-31T23:59:59.000Z', description: 'Coupon expiration date' })
  @IsDateString()
  validUntil: string;

  @ApiProperty({ example: 500, description: 'Maximum usage cap across all users', default: 100 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  usageLimit?: number;

  @ApiProperty({ example: true, description: 'Whether coupon is active', default: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
