import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { prisma } from '@ethio-gebaya/database';
import { CreateSellerProductDto } from './dto/create-seller-product.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { UpdateSellerOrderStatusDto } from './dto/update-order-status.dto';

@Injectable()
export class SellerService {
  async getStoreMetrics(ownerId: string): Promise<any> {
    const store = await prisma.store.findFirst({
      where: { ownerId },
      include: {
        products: {
          select: {
            id: true,
            name: true,
            status: true,
            rating: true,
            basePrice: true,
            variants: { select: { id: true, sku: true, price: true, stock: true } },
          },
        },
      },
    });

    if (!store) {
      throw new NotFoundException('No active merchant store registered for this user.');
    }

    const orders = await prisma.order.findMany({
      where: { storeId: store.id },
      include: { items: true, buyer: { select: { fullName: true, phoneNumber: true } } },
      orderBy: { createdAt: 'desc' },
    });

    const totalSales = orders
      .filter((order) => order.status === 'DELIVERED')
      .reduce((acc, curr) => acc + curr.totalAmount, 0);
    const completedOrders = orders.filter((o) => o.status === 'DELIVERED').length;
    const pendingOrders = orders.filter((o) => o.status === 'PENDING' || o.status === 'PROCESSING').length;

    return {
      store,
      storeStatus: store.status,
      metrics: {
        totalRevenueETB: totalSales,
        completedOrders,
        pendingOrders,
        activeListingsCount: store.products.filter((product) => product.status === 'ACTIVE').length,
        rating: store.rating,
      },
      recentOrders: orders.slice(0, 10),
    };
  }

  async createProduct(ownerId: string, dto: CreateSellerProductDto): Promise<any> {
    const store = await prisma.store.findFirst({
      where: { ownerId },
    });

    if (!store) {
      throw new ForbiddenException('User must own a store to add products.');
    }
    if (store.status !== 'ACTIVE') {
      throw new ForbiddenException('Store must be verified and active before managing products.');
    }
    if (dto.salePrice !== undefined && dto.salePrice >= dto.basePrice) {
      throw new BadRequestException('Sale price must be lower than the base price.');
    }

    const product = await prisma.product.create({
      data: {
        storeId: store.id,
        name: dto.name,
        slug: dto.slug,
        description: dto.description,
        basePrice: dto.basePrice,
        salePrice: dto.salePrice,
        categoryId: dto.categoryId,
        brandId: dto.brandId,
        images: dto.images,
        variants: {
          create: {
            sku: `${dto.slug.toUpperCase()}-DEFAULT`,
            name: 'Standard Variant',
            price: dto.basePrice,
            stock: dto.initialStock,
          },
        },
      },
      include: { variants: true },
    });

    return product;
  }

  async updateProductStock(ownerId: string, productId: string, dto: UpdateStockDto): Promise<any> {
    const store = await prisma.store.findFirst({
      where: { ownerId },
    });

    if (!store) {
      throw new ForbiddenException('User does not own a merchant store.');
    }
    if (store.status !== 'ACTIVE') {
      throw new ForbiddenException('Store must be verified and active before managing inventory.');
    }

    const product = await prisma.product.findFirst({
      where: { id: productId, storeId: store.id },
      include: { variants: true },
    });

    if (!product) {
      throw new NotFoundException('Product not found in user store inventory.');
    }

    if (product.variants.length > 0) {
      await prisma.productVariant.update({
        where: { id: product.variants[0].id },
        data: { stock: dto.stock },
      });
    }

    const updatedProduct = await prisma.product.update({
      where: { id: productId },
      data: {
        status: dto.stock === 0 ? 'OUT_OF_STOCK' : 'ACTIVE',
      },
      include: { variants: true },
    });

    return updatedProduct;
  }

  async updateOrderStatus(ownerId: string, orderId: string, dto: UpdateSellerOrderStatusDto): Promise<any> {
    const store = await prisma.store.findFirst({
      where: { ownerId },
    });

    if (!store) {
      throw new ForbiddenException('User does not own a merchant store.');
    }
    if (store.status !== 'ACTIVE') {
      throw new ForbiddenException('Store must be verified and active before fulfilling orders.');
    }

    const order = await prisma.order.findFirst({
      where: { id: orderId, storeId: store.id },
    });

    if (!order) {
      throw new NotFoundException('Order not found for this merchant store.');
    }

    const allowedNextStatuses: Record<string, string[]> = {
      CONFIRMED: ['PROCESSING'],
      PROCESSING: ['SHIPPED'],
    };
    if (!allowedNextStatuses[order.status]?.includes(dto.status)) {
      throw new BadRequestException(`Seller cannot move an order from ${order.status} to ${dto.status}.`);
    }

    const updatedOrder = await prisma.order.update({
      where: { id: orderId },
      data: { status: dto.status },
    });

    return updatedOrder;
  }
}
