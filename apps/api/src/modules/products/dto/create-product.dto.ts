import {
  IsNotEmpty,
  IsString,
  IsNumber,
  IsOptional,
  IsArray,
  IsBoolean,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CreateVariantDto {
  @ApiProperty({ example: 'VAR-RED-XL', description: 'Unique Stock Keeping Unit' })
  @IsString()
  @IsNotEmpty()
  sku: string;

  @ApiProperty({ example: 'Red / XL', description: 'Variant display label' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 1250, description: 'Price in ETB' })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ example: 50, description: 'Stock quantity available' })
  @IsNumber()
  @Min(0)
  stock: number;

  @ApiProperty({ example: { color: 'Red', size: 'XL' }, required: false })
  @IsOptional()
  attributes?: Record<string, any>;
}

export class CreateProductDto {
  @ApiProperty({ example: 'store-uuid-here', description: 'Merchant Store ID' })
  @IsString()
  @IsNotEmpty()
  storeId: string;

  @ApiProperty({ example: 'category-uuid-here', description: 'Category ID' })
  @IsString()
  @IsNotEmpty()
  categoryId: string;

  @ApiProperty({ example: 'Yirgacheffe Grade 1 Organic Coffee', description: 'Product title' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'yirgacheffe-grade-1-organic-coffee', description: 'Unique URL slug' })
  @IsString()
  @IsNotEmpty()
  slug: string;

  @ApiProperty({ example: 'Single-origin washed Ethiopian arabica coffee beans.', description: 'Rich description' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 1450, description: 'Base price in ETB' })
  @IsNumber()
  @Min(0)
  basePrice: number;

  @ApiProperty({ example: 1250, required: false, description: 'Promotional sale price in ETB' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  salePrice?: number;

  @ApiProperty({ example: true, required: false, description: 'Highlight on marketplace home' })
  @IsOptional()
  @IsBoolean()
  featured?: boolean;

  @ApiProperty({ example: ['https://assets.gebaya.et/coffee1.jpg'], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[];

  @ApiProperty({ type: [CreateVariantDto], required: false })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateVariantDto)
  variants?: CreateVariantDto[];
}
