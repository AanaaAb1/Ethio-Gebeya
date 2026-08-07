import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { prisma } from '@ethio-gebaya/database';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';

@Injectable()
export class OrdersService {
  async createOrder(buyerId: string, dto: CreateOrderDto): Promise<any> {
    if (!dto.items || dto.items.length === 0) {
      throw new BadRequestException('Order must contain at least one item');
    }

    const quantities = new Map<string, number>();
    for (const item of dto.items) {
      const key = `${item.productId}:${item.variantId || ''}`;
      quantities.set(key, (quantities.get(key) || 0) + item.quantity);
    }

    const normalizedItems = Array.from(quantities.entries()).map(([key, quantity]) => {
      const [productId, variantId] = key.split(':');
      return { productId, variantId: variantId || undefined, quantity };
    });

    const products = await prisma.product.findMany({
      where: { id: { in: normalizedItems.map((item) => item.productId) }, status: 'ACTIVE' },
      include: { variants: true },
    });

    if (products.length !== new Set(normalizedItems.map((item) => item.productId)).size) {
      throw new BadRequestException('One or more products are unavailable');
    }

    const storeIds = new Set(products.map((product) => product.storeId));
    if (storeIds.size !== 1) {
      throw new BadRequestException('Each order must contain products from one store');
    }

    const pricedItems = normalizedItems.map((item) => {
      const product = products.find((candidate) => candidate.id === item.productId)!;
      const variant = item.variantId
        ? product.variants.find((candidate) => candidate.id === item.variantId)
        : undefined;

      if (item.variantId && !variant) {
        throw new BadRequestException(`Selected variant is invalid for '${product.name}'`);
      }
      if (product.variants.length > 0 && !variant) {
        throw new BadRequestException(`A variant is required for '${product.name}'`);
      }
      if (variant && variant.stock < item.quantity) {
        throw new BadRequestException(`Only ${variant.stock} unit(s) of '${product.name}' are available`);
      }

      const unitPrice = variant?.price ?? product.salePrice ?? product.basePrice;
      return { ...item, unitPrice, totalPrice: unitPrice * item.quantity };
    });

    const subtotal = pricedItems.reduce((sum, item) => sum + item.totalPrice, 0);
    const shippingFee = dto.address.region.toLowerCase().includes('addis') ? 150 : 350;
    const totalAmount = subtotal + shippingFee;
    const orderNumber = `EG-ORD-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;

    return prisma.$transaction(async (tx) => {
      for (const item of pricedItems) {
        if (item.variantId) {
          const updated = await tx.productVariant.updateMany({
            where: { id: item.variantId, stock: { gte: item.quantity } },
            data: { stock: { decrement: item.quantity } },
          });
          if (updated.count !== 1) {
            throw new BadRequestException('Stock changed while placing the order. Please review your cart.');
          }
        }
      }

      const address = await tx.address.create({
        data: { userId: buyerId, ...dto.address },
      });

      return tx.order.create({
        data: {
          orderNumber,
          buyerId,
          storeId: products[0].storeId,
          addressId: address.id,
          subtotal,
          shippingFee,
          totalAmount,
          deliveryType: dto.deliveryType || 'STANDARD_HOME_DELIVERY',
          status: dto.paymentMethod === 'CASH_ON_DELIVERY' ? 'CONFIRMED' : 'PENDING',
          items: { create: pricedItems },
        },
        include: {
          items: { include: { product: true, variant: true } },
          address: true,
          store: { select: { name: true, slug: true } },
          payments: true,
        },
      });
    });
  }

  async findUserOrders(buyerId: string): Promise<any> {
    return prisma.order.findMany({
      where: { buyerId },
      orderBy: { createdAt: 'desc' },
      include: {
        items: { include: { product: true } },
        store: { select: { name: true, slug: true } },
        payments: true,
      },
    });
  }

  async findOrderById(orderId: string, actor?: { sub: string; role: string }): Promise<any> {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: { include: { product: true, variant: true } },
        address: true,
        store: true,
        payments: true,
      },
    });

    if (!order) {
      throw new NotFoundException(`Order with ID '${orderId}' not found`);
    }

    const privilegedRoles = ['SUPER_ADMIN', 'ADMIN', 'LOGISTICS'];
    const isOwner = actor?.sub === order.buyerId;
    const isStoreOwner = actor?.role === 'SELLER' && order.store.ownerId === actor.sub;
    if (actor && !isOwner && !isStoreOwner && !privilegedRoles.includes(actor.role)) {
      throw new ForbiddenException('You do not have access to this order');
    }

    return order;
  }

  async updateOrderStatus(orderId: string, dto: UpdateOrderStatusDto, actor?: { sub: string; role: string }): Promise<any> {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { store: { select: { ownerId: true } } },
    });
    if (!order) {
      throw new NotFoundException(`Order '${orderId}' not found`);
    }

    if (actor?.role === 'SELLER' && order.store.ownerId !== actor.sub) {
      throw new ForbiddenException('Sellers can only update orders for their own store');
    }

    return prisma.order.update({
      where: { id: orderId },
      data: { status: dto.status },
      include: { items: true, address: true },
    });
  }
}
