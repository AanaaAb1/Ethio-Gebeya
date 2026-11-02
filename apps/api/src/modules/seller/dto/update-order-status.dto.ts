import { IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum SellerOrderStatus {
  PROCESSING = 'PROCESSING',
  SHIPPED = 'SHIPPED',
}

export class UpdateSellerOrderStatusDto {
  @ApiProperty({ enum: SellerOrderStatus, example: SellerOrderStatus.PROCESSING })
  @IsEnum(SellerOrderStatus)
  status: SellerOrderStatus;
}
