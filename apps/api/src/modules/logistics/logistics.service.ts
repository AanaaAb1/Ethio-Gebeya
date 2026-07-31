import { Injectable, NotFoundException } from '@nestjs/common';
import { prisma } from '@ethio-gebaya/database';
import { UpdateShipmentStatusDto } from './dto/update-shipment-status.dto';

@Injectable()
export class LogisticsService {
  async getActiveShipments(): Promise<any> {
    return prisma.order.findMany({
      where: {
        status: {
          in: ['CONFIRMED', 'PROCESSING', 'SHIPPED'],
        },
      },
      include: {
        buyer: { select: { fullName: true, phoneNumber: true, email: true } },
        address: true,
        store: { select: { name: true, slug: true } },
        items: { include: { product: { select: { name: true, images: true } } } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateShipmentStatus(orderId: string, dto: UpdateShipmentStatusDto): Promise<any> {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
    });

    if (!order) {
      throw new NotFoundException(`Shipment order '${orderId}' not found.`);
    }

    const updatedOrder = await prisma.order.update({
      where: { id: orderId },
      data: { status: dto.status as any },
      include: {
        buyer: { select: { fullName: true, phoneNumber: true } },
        address: true,
      },
    });

    // Create Audit log entry for tracking delivery lifecycle
    await prisma.auditLog.create({
      data: {
        action: `LOGISTICS_SHIPMENT_${dto.status}`,
        resource: `order:${orderId}`,
        details: { status: dto.status, notes: dto.notes || 'Status updated by courier dispatcher' },
      },
    });

    return updatedOrder;
  }

  async getDeliveryMetrics(): Promise<any> {
    const totalOrders = await prisma.order.count();
    const deliveredCount = await prisma.order.count({ where: { status: 'DELIVERED' } });
    const inTransitCount = await prisma.order.count({ where: { status: 'SHIPPED' } });
    const pendingCount = await prisma.order.count({ where: { status: 'PROCESSING' } });

    return {
      totalOrders,
      deliveredCount,
      inTransitCount,
      pendingCount,
      successRate: totalOrders > 0 ? ((deliveredCount / totalOrders) * 100).toFixed(1) + '%' : '100%',
    };
  }
}
