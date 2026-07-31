import { IsString, IsBoolean, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAddressDto {
  @ApiProperty({ example: 'Abebe Bikila' })
  @IsString()
  recipientName: string;

  @ApiProperty({ example: '+251911234567' })
  @IsString()
  phoneNumber: string;

  @ApiProperty({ example: 'Addis Ababa' })
  @IsString()
  region: string;

  @ApiProperty({ example: 'Bole' })
  @IsString()
  subCity: string;

  @ApiPropertyOptional({ example: 'Woreda 03' })
  @IsOptional()
  @IsString()
  woreda?: string;

  @ApiProperty({ example: 'Behind Friendship City Center' })
  @IsString()
  landmark: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  isDefault?: boolean;
}
