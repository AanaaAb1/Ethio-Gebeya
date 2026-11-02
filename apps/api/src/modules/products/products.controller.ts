import { Controller, Post, Get, Body, Query, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { QueryProductDto } from './dto/query-product.dto';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '@ethio-gebaya/database';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('Product Catalog & Inventory')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @ApiOperation({ summary: 'Search and filter active catalog products with pagination' })
  async findAll(@Query() query: QueryProductDto): Promise<any> {
    return this.productsService.findAll(query);
  }

  @Get('categories')
  @ApiOperation({ summary: 'List product categories for the marketplace' })
  async findCategories(): Promise<any> {
    return this.productsService.findCategories();
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get detailed product specifications, variants, and reviews by slug' })
  async findBySlug(@Param('slug') slug: string): Promise<any> {
    return this.productsService.findBySlug(slug);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new product with variants (Sellers & Admins)' })
  async create(@Body() dto: CreateProductDto): Promise<any> {
    return this.productsService.createProduct(dto);
  }
}
