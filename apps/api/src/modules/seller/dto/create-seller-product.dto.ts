import { IsString, IsNumber, IsOptional, IsArray, Min, IsInt, IsNotEmpty, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateSellerProductDto {
  @ApiProperty({ example: 'Yirgacheffe Single-Origin Grade 1 Coffee Beans' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'yirgacheffe-grade-1-coffee' })
  @IsString()
  @Matches(/^[a-z0-9-]+$/)
  slug: string;

  @ApiProperty({ example: 'Premium single-origin Ethiopian coffee beans from Yirgacheffe region.' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 1450.0 })
  @IsNumber()
  @Min(0.01)
  basePrice: number;

  @ApiPropertyOptional({ example: 1250.0 })
  @IsOptional()
  @IsNumber()
  @Min(0.01)
  salePrice?: number;

  @ApiProperty({ example: 'cat-coffee-01' })
  @IsString()
  @IsNotEmpty()
  categoryId: string;

  @ApiPropertyOptional({ example: 'brand-yirga-01' })
  @IsOptional()
  @IsString()
  brandId?: string;

  @ApiProperty({ example: ['https://images.unsplash.com/photo-1559056199-641a0ac8b55e'] })
  @IsArray()
  images: string[];

  @ApiProperty({ example: 50 })
  @IsInt()
  @Min(0)
  initialStock: number;
}
