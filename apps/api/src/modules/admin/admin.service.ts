import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { prisma, Prisma, StoreStatus } from '@ethio-gebaya/database';
import * as bcrypt from 'bcryptjs';
import { randomBytes } from 'crypto';
import { CreateSellerAccountDto } from './dto/create-seller-account.dto';

@Injectable()
export class AdminService {
  async createSellerAccount(dto: CreateSellerAccountDto, adminId: string): Promise<any> {
    const [existingUser, existingStore] = await Promise.all([
      prisma.user.findFirst({
        where: {
          OR: [
            { email: dto.email },
            ...(dto.phoneNumber ? [{ phoneNumber: dto.phoneNumber }] : []),
          ],
        },
        select: { id: true },
      }),
      prisma.store.findUnique({
        where: { slug: dto.storeSlug },
        select: { id: true },
      }),
    ]);

    if (existingUser) {
      throw new ConflictException('A user with this email or phone number already exists');
    }
    if (existingStore) {
      throw new ConflictException('A store with this slug already exists');
    }

    const temporaryPassword = randomBytes(18).toString('base64url');
    const passwordHash = await bcrypt.hash(temporaryPassword, 12);
    const result = await prisma.$transaction(async (transaction) => {
      const owner = await transaction.user.create({
        data: {
          email: dto.email,
          fullName: dto.fullName,
          phoneNumber: dto.phoneNumber,
          passwordHash,
          role: 'SELLER',
        },
        select: { id: true, email: true, fullName: true, phoneNumber: true, role: true },
      });

      const store = await transaction.store.create({
        data: {
          ownerId: owner.id,
          name: dto.storeName,
          slug: dto.storeSlug,
          description: dto.storeDescription,
          tinNumber: dto.tinNumber,
          status: 'PENDING_VERIFICATION',
        },
      });

      await transaction.auditLog.create({
        data: {
          userId: adminId,
          action: 'ADMIN_SELLER_CREATED',
          resource: `store:${store.id}`,
          details: { sellerId: owner.id, storeSlug: store.slug },
        },
      });

      return { owner, store };
    }).catch((error: unknown) => {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException('Seller email, phone number, or store slug is already in use');
      }
      throw error;
    });

    return { ...result, temporaryPassword };
  }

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

  async updateStoreStatus(storeId: string, status: StoreStatus, adminId: string): Promise<any> {
    const store = await prisma.store.findUnique({ where: { id: storeId } });
    if (!store) {
      throw new NotFoundException('Store not found');
    }

    return prisma.$transaction(async (transaction) => {
      const updatedStore = await transaction.store.update({
        where: { id: storeId },
        data: { status },
        include: {
          owner: {
            select: { id: true, email: true, fullName: true },
          },
        },
      });
      await transaction.auditLog.create({
        data: {
          userId: adminId,
          action: 'ADMIN_STORE_STATUS_UPDATED',
          resource: `store:${storeId}`,
          details: { status },
        },
      });
      return updatedStore;
    });
  }

  async getPlatformAnalytics(): Promise<any> {
    const [
      totalStores,
      totalProducts,
      totalOrders,
      aggregateOrders,
      deliveredOrders,
      totalUsers,
      activeStores,
      pendingStores,
    ] = await Promise.all([
      prisma.store.count(),
      prisma.product.count(),
      prisma.order.count(),
      prisma.order.aggregate({
        where: { status: { notIn: ['CANCELLED', 'REFUNDED'] } },
        _sum: {
          totalAmount: true,
        },
      }),
      prisma.order.aggregate({
        where: { status: 'DELIVERED' },
        _sum: { totalAmount: true },
      }),
      prisma.user.count(),
      prisma.store.count({ where: { status: StoreStatus.ACTIVE } }),
      prisma.store.count({ where: { status: StoreStatus.PENDING_VERIFICATION } }),
    ]);

    const gmv = aggregateOrders._sum.totalAmount ?? 0;
    const platformCommission = (deliveredOrders._sum.totalAmount ?? 0) * 0.05;

    return {
      gmv,
      platformCommission,
      totalOrders,
      totalStores,
      activeStores,
      pendingStores,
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
