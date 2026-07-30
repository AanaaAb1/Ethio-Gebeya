import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { prisma, StoreStatus } from '@ethio-gebaya/database';

@Injectable()
export class AdminService {
  async getAllStores(): Promise<any> {
    return prisma.store.findMany({
      include: {
        owner: {
          select: {
            id: true,
            fullName: true,
            email: true,
            phoneNumber: true,
          },
        },
        _count: {
          select: {
            products: true,
            orders: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStoreStatus(storeId: string, status: StoreStatus): Promise<any> {
    const store = await prisma.store.findUnique({ where: { id: storeId } });
    if (!store) {
      throw new NotFoundException('Store not found');
    }

    return prisma.store.update({
      where: { id: storeId },
      data: { status },
      include: {
        owner: {
          select: { id: true, email: true, fullName: true },
        },
      },
    });
  }

  async getPlatformAnalytics(): Promise<any> {
    const [totalStores, totalProducts, totalOrders, aggregateOrders, totalUsers] = await Promise.all([
      prisma.store.count(),
      prisma.product.count(),
      prisma.order.count(),
      prisma.order.aggregate({
        _sum: {
          totalAmount: true,
        },
      }),
      prisma.user.count(),
    ]);

    const activeStores = await prisma.store.count({
      where: { status: StoreStatus.ACTIVE },
    });

    const gmv = aggregateOrders._sum.totalAmount ?? 0;
    const platformCommission = gmv * 0.05; // 5% fee

    return {
      gmv,
      platformCommission,
      totalOrders,
      totalStores,
      activeStores,
      pendingStores: totalStores - activeStores,
      totalProducts,
      totalUsers,
    };
  }

  async getStorePayoutDetails(storeId: string): Promise<any> {
    const store = await prisma.store.findUnique({
      where: { id: storeId },
      include: { owner: true },
    });

    if (!store) {
      throw new NotFoundException('Store not found');
    }

    const completedOrders = await prisma.order.findMany({
      where: {
        storeId,
        status: 'DELIVERED',
      },
    });

    const totalSales = completedOrders.reduce((sum, order) => sum + order.totalAmount, 0);
    const platformFeeRate = 0.05; // 5% commission rate
    const platformCommission = totalSales * platformFeeRate;
    const netPayout = totalSales - platformCommission;

    return {
      storeId: store.id,
      storeName: store.name,
      ownerName: store.owner.fullName,
      tinNumber: store.tinNumber ?? 'N/A',
      completedOrdersCount: completedOrders.length,
      totalSalesETB: totalSales,
      platformCommissionETB: platformCommission,
      netPayoutETB: netPayout,
      currency: 'ETB',
    };
  }
}
