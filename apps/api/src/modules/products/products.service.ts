import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { prisma } from '@ethio-gebaya/database';
import { CreateProductDto } from './dto/create-product.dto';
import { QueryProductDto } from './dto/query-product.dto';

@Injectable()
export class ProductsService {
  async createProduct(dto: CreateProductDto): Promise<any> {
    const existingSlug = await prisma.product.findUnique({
      where: { slug: dto.slug },
    });

    if (existingSlug) {
      throw new ConflictException(`Product slug '${dto.slug}' already exists`);
    }

    const product = await prisma.product.create({
      data: {
        storeId: dto.storeId,
        categoryId: dto.categoryId,
        name: dto.name,
        slug: dto.slug,
        description: dto.description,
        basePrice: dto.basePrice,
        salePrice: dto.salePrice,
        featured: dto.featured || false,
        images: dto.images || [],
        variants: dto.variants?.length
          ? {
              create: dto.variants.map((v) => ({
                sku: v.sku,
                name: v.name,
                price: v.price,
                stock: v.stock,
                attributes: v.attributes,
              })),
            }
          : undefined,
      },
      include: {
        variants: true,
        store: { select: { id: true, name: true, slug: true, rating: true } },
        category: { select: { id: true, name: true, slug: true } },
      },
    });

    return product;
  }

  async findAll(query: QueryProductDto): Promise<any> {
    const { page = 1, limit = 12, search, categoryId, storeId, minPrice, maxPrice, sortBy = 'createdAt', sortOrder = 'desc' } = query;
    const skip = (page - 1) * limit;

    const where: any = {
      status: 'ACTIVE',
      store: { status: 'ACTIVE' },
    };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (categoryId) {
      where.categoryId = categoryId;
    }

    if (storeId) {
      where.storeId = storeId;
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      where.basePrice = {};
      if (minPrice !== undefined) where.basePrice.gte = minPrice;
      if (maxPrice !== undefined) where.basePrice.lte = maxPrice;
    }

    const [items, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
        include: {
          store: { select: { name: true, slug: true, rating: true } },
          category: { select: { name: true, slug: true } },
          variants: true,
        },
      }),
      prisma.product.count({ where }),
    ]);

    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findBySlug(slug: string): Promise<any> {
    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        store: true,
        category: true,
        variants: true,
        reviews: {
          take: 10,
          orderBy: { createdAt: 'desc' },
          include: { user: { select: { fullName: true, avatarUrl: true } } },
        },
      },
    });

    if (!product || product.status !== 'ACTIVE' || product.store.status !== 'ACTIVE') {
      throw new NotFoundException(`Product with slug '${slug}' not found`);
    }

    return product;
  }

  async findCategories(): Promise<any> {
    return prisma.category.findMany({
      orderBy: { name: 'asc' },
      select: { id: true, name: true, slug: true },
    });
  }
}
