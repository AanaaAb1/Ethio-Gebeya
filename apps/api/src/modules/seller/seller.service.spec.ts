import { Test, TestingModule } from '@nestjs/testing';
import { SellerService } from './seller.service';
import { prisma } from '@ethio-gebaya/database';
import { NotFoundException, ForbiddenException } from '@nestjs/common';

jest.mock('@ethio-gebaya/database', () => ({
  prisma: {
    store: {
      findFirst: jest.fn(),
    },
    order: {
      findMany: jest.fn(),
      findFirst: jest.fn(),
      update: jest.fn(),
    },
    product: {
      create: jest.fn(),
      findFirst: jest.fn(),
      update: jest.fn(),
    },
    productVariant: {
      update: jest.fn(),
    },
  },
}));

describe('SellerService', () => {
  let service: SellerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SellerService],
    }).compile();

    service = module.get<SellerService>(SellerService);
    jest.clearAllMocks();
  });

  describe('getStoreMetrics', () => {
    it('should throw NotFoundException if merchant store does not exist', async () => {
      (prisma.store.findFirst as jest.Mock).mockResolvedValue(null);

      await expect(service.getStoreMetrics('user-1')).rejects.toThrow(NotFoundException);
    });

    it('should return store details and analytics metrics', async () => {
      const mockStore = { id: 'store-1', name: 'Merkato Hub', rating: 4.8, products: [] };
      (prisma.store.findFirst as jest.Mock).mockResolvedValue(mockStore);
      (prisma.order.findMany as jest.Mock).mockResolvedValue([
        { id: 'o-1', totalAmount: 1500, status: 'DELIVERED', items: [] },
        { id: 'o-2', totalAmount: 3000, status: 'PROCESSING', items: [] },
      ]);

      const result = await service.getStoreMetrics('user-1');

      expect(result.store.name).toBe('Merkato Hub');
      expect(result.metrics.totalRevenueETB).toBe(4500);
      expect(result.metrics.completedOrders).toBe(1);
    });
  });

  describe('createProduct', () => {
    it('should throw ForbiddenException if user has no merchant store', async () => {
      (prisma.store.findFirst as jest.Mock).mockResolvedValue(null);

      await expect(
        service.createProduct('user-1', {
          name: 'Coffee',
          slug: 'coffee',
          description: 'Desc',
          basePrice: 100,
          categoryId: 'cat-1',
          images: [],
          initialStock: 10,
        }),
      ).rejects.toThrow(ForbiddenException);
    });
  });
});
