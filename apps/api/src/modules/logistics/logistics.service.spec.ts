import { Test, TestingModule } from '@nestjs/testing';
import { LogisticsService } from './logistics.service';
import { prisma } from '@ethio-gebaya/database';
import { NotFoundException } from '@nestjs/common';

jest.mock('@ethio-gebaya/database', () => ({
  prisma: {
    order: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      count: jest.fn(),
    },
    auditLog: {
      create: jest.fn(),
    },
  },
}));

describe('LogisticsService', () => {
  let service: LogisticsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LogisticsService],
    }).compile();

    service = module.get<LogisticsService>(LogisticsService);
    jest.clearAllMocks();
  });

  describe('updateShipmentStatus', () => {
    it('should throw NotFoundException if shipment order does not exist', async () => {
      (prisma.order.findUnique as jest.Mock).mockResolvedValue(null);

      await expect(
        service.updateShipmentStatus('ord-invalid', { status: 'DELIVERED' as any }),
      ).rejects.toThrow(NotFoundException);
    });

    it('should update status and record audit log', async () => {
      (prisma.order.findUnique as jest.Mock).mockResolvedValue({ id: 'ord-100', status: 'SHIPPED' });
      (prisma.order.update as jest.Mock).mockResolvedValue({ id: 'ord-100', status: 'DELIVERED' });
      (prisma.auditLog.create as jest.Mock).mockResolvedValue({ id: 'audit-1' });

      const result = await service.updateShipmentStatus('ord-100', {
        status: 'DELIVERED' as any,
        notes: 'Delivered to home landmark',
      });

      expect(result.status).toBe('DELIVERED');
      expect(prisma.auditLog.create).toHaveBeenCalled();
    });
  });
});
