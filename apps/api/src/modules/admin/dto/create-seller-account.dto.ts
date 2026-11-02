import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, IsString, Matches, MinLength } from 'class-validator';

export class CreateSellerAccountDto {
  @ApiProperty({ example: 'seller@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Abebe Tadesse' })
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiPropertyOptional({ example: '+251911223344' })
  @IsOptional()
  @IsString()
  phoneNumber?: string;

  @ApiProperty({ example: 'Merkato Coffee House' })
  @IsString()
  @IsNotEmpty()
  storeName: string;

  @ApiProperty({ example: 'merkato-coffee-house' })
  @IsString()
  @Matches(/^[a-z0-9-]+$/, {
    message: 'Store slug must contain only lowercase letters, numbers, and hyphens',
  })
  storeSlug: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  storeDescription?: string;

  @ApiPropertyOptional({ example: '0012345678' })
  @IsOptional()
  @IsString()
  tinNumber?: string;
}
