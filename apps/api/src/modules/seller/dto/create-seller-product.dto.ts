import { IsString, IsNumber, IsOptional, IsArray, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateSellerProductDto {
  @ApiProperty({ example: 'Yirgacheffe Single-Origin Grade 1 Coffee Beans' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'yirgacheffe-grade-1-coffee' })
  @IsString()
  slug: string;

  @ApiProperty({ example: 'Premium single-origin Ethiopian coffee beans from Yirgacheffe region.' })
  @IsString()
  description: string;

  @ApiProperty({ example: 1450.0 })
  @IsNumber()
  @Min(0)
  basePrice: number;

  @ApiPropertyOptional({ example: 1250.0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  salePrice?: number;

  @ApiProperty({ example: 'cat-coffee-01' })
  @IsString()
  categoryId: string;

  @ApiPropertyOptional({ example: 'brand-yirga-01' })
  @IsOptional()
  @IsString()
  brandId?: string;

  @ApiProperty({ example: ['https://images.unsplash.com/photo-1559056199-641a0ac8b55e'] })
  @IsArray()
  images: string[];

  @ApiProperty({ example: 50 })
  @IsNumber()
  @Min(0)
  initialStock: number;
}
