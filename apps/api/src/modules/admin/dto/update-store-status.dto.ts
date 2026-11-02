import { ApiProperty } from '@nestjs/swagger';
import { StoreStatus } from '@ethio-gebaya/database';
import { IsEnum } from 'class-validator';

export class UpdateStoreStatusDto {
  @ApiProperty({ enum: StoreStatus })
  @IsEnum(StoreStatus)
  status: StoreStatus;
}
