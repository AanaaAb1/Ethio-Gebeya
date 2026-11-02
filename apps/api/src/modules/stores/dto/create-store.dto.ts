import { IsNotEmpty, IsString, IsOptional, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateStoreDto {
  @ApiProperty({ example: 'seller-user-id', description: 'Existing seller account that owns this store' })
  @IsString()
  @IsNotEmpty()
  ownerId: string;

  @ApiProperty({ example: 'Merkato Fashion Hub', description: 'Store name' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'merkato-fashion-hub', description: 'URL slug' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-z0-9-]+$/, { message: 'Slug must contain only lowercase letters, numbers, and hyphens' })
  slug: string;

  @ApiProperty({ example: 'Leading fashion boutique in Merkato Addis Ababa', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: '0012345678', required: false, description: 'Ethiopian TIN Number' })
  @IsOptional()
  @IsString()
  tinNumber?: string;
}
