import {
  IsNotEmpty,
  IsString,
  IsNumber,
  IsOptional,
  IsArray,
  IsIn,
  IsInt,
  IsEnum,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { PaymentMethod, DeliveryType } from '@ethio-gebaya/database';

export class OrderItemInputDto {
  @ApiProperty({ example: 'product-uuid-here' })
  @IsString()
  @IsNotEmpty()
  productId: string;

  @ApiProperty({ example: 'variant-uuid-here', required: false })
  @IsOptional()
  @IsString()
  variantId?: string;

  @ApiProperty({ example: 2 })
  @IsNumber()
  @IsInt()
  @Min(1)
  quantity: number;
}

export class EthiopianAddressDto {
  @ApiProperty({ example: 'Abebe Bikila' })
  @IsString()
  @IsNotEmpty()
  recipientName: string;

  @ApiProperty({ example: '+251911223344' })
  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  @ApiProperty({ example: 'Addis Ababa' })
  @IsString()
  @IsNotEmpty()
  region: string;

  @ApiProperty({ example: 'Bole' })
  @IsString()
  @IsNotEmpty()
  subCity: string;

  @ApiProperty({ example: 'Woreda 03', required: false })
  @IsOptional()
  @IsString()
  woreda?: string;

  @ApiProperty({ example: 'Behind Friendship City Center, near Edna Mall' })
  @IsString()
  @IsNotEmpty()
  landmark: string;
}

export class CreateOrderDto {
  @ApiProperty({ type: [OrderItemInputDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemInputDto)
  items: OrderItemInputDto[];

  @ApiProperty({ type: EthiopianAddressDto })
  @ValidateNested()
  @Type(() => EthiopianAddressDto)
  address: EthiopianAddressDto;

  @ApiProperty({ enum: [PaymentMethod.CHAPA, PaymentMethod.TELEBIRR, PaymentMethod.CASH_ON_DELIVERY] })
  @IsIn([PaymentMethod.CHAPA, PaymentMethod.TELEBIRR, PaymentMethod.CASH_ON_DELIVERY])
  paymentMethod: PaymentMethod;

  @ApiProperty({ required: false, example: 'ETHIO2026' })
  @IsOptional()
  @IsString()
  couponCode?: string;

  @ApiProperty({ enum: DeliveryType, default: DeliveryType.STANDARD_HOME_DELIVERY })
  @IsOptional()
  @IsEnum(DeliveryType)
  deliveryType?: DeliveryType;
}
