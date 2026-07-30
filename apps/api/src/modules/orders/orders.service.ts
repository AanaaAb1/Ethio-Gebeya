import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { prisma } from '@ethio-gebaya/database';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';

@Injectable()
export class OrdersService {
  async createOrder(buyerId: string, dto: CreateOrderDto): Promise<any> {
    if (!dto.items || dto.items.length === 0) {
      throw new BadRequestException('Order must contain at least one item');
    }

    // Calculate Subtotal
    const subtotal = dto.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

    // Calculate shipping fee based on sub-city inside Addis Ababa or regions
    const shippingFee = dto.address.region.toLowerCase().includes('addis') ? 150 : 350;
    const totalAmount = subtotal + shippingFee;

    const orderNumber = `EG-ORD-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    // Create delivery address first or inline
    const address = await prisma.address.create({
      data: {
        userId: buyerId,
        recipientName: dto.address.recipientName,
        phoneNumber: dto.address.phoneNumber,
        region: dto.address.region,
        subCity: dto.address.subCity,
        woreda: dto.address.woreda,
        landmark: dto.address.landmark,
      },
    });

    const order = await prisma.order.create({
      data: {
        orderNumber,
        buyerId,
        storeId: dto.storeId,
        addressId: address.id,
        subtotal,
        shippingFee,
        totalAmount,
        deliveryType: dto.deliveryType || 'STANDARD_HOME_DELIVERY',
        items: {
          create: dto.items.map((item) => ({
            productId: item.productId,
            variantId: item.variantId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            totalPrice: item.unitPrice * item.quantity,
          })),
        },
      },
      include: {
        items: { include: { product: true } },
        address: true,
        store: { select: { name: true, slug: true } },
        payments: true,
      },
    });

    return order;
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

  async findOrderById(orderId: string): Promise<any> {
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

    return order;
  }

  async updateOrderStatus(orderId: string, dto: UpdateOrderStatusDto): Promise<any> {
    const order = await prisma.order.findUnique({ where: { id: orderId } });
    if (!order) {
      throw new NotFoundException(`Order '${orderId}' not found`);
    }

    return prisma.order.update({
      where: { id: orderId },
      data: { status: dto.status },
      include: { items: true, address: true },
    });
  }
}
