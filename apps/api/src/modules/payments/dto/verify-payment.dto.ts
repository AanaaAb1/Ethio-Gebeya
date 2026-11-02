import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsString, MinLength } from 'class-validator';

export class VerifyPaymentDto {
  @ApiProperty({ example: 'EG-transaction-reference' })
  @IsString()
  @MinLength(1)
  txRef: string;

  @ApiProperty({ enum: ['CHAPA', 'TELEBIRR'] })
  @IsIn(['CHAPA', 'TELEBIRR'])
  provider: string;
}
