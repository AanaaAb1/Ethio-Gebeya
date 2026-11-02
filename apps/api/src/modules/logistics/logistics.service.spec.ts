import { Test, TestingModule } from '@nestjs/testing';
import { LogisticsService } from './logistics.service';
import { prisma } from '@ethio-gebaya/database';
import { BadRequestException, NotFoundException } from '@nestjs/common';

jest.mock('@ethio-gebaya/database', () => ({
  prisma: {
    order: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      updateMany: jest.fn(),
      count: jest.fn(),
    },
    auditLog: {
      create: jest.fn(),
    },
    $transaction: jest.fn(),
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
      const transaction = {
        order: {
          updateMany: jest.fn().mockResolvedValue({ count: 1 }),
          findUnique: jest.fn().mockResolvedValue({ id: 'ord-100', status: 'DELIVERED' }),
        },
        auditLog: { create: jest.fn().mockResolvedValue({ id: 'audit-1' }) },
      };
      (prisma.$transaction as jest.Mock).mockImplementation((callback) => callback(transaction));

      const result = await service.updateShipmentStatus('ord-100', {
        status: 'DELIVERED' as any,
        notes: 'Delivered to home landmark',
      });

      expect(result.status).toBe('DELIVERED');
      expect(transaction.auditLog.create).toHaveBeenCalled();
    });

    it('does not allow a shipment to skip delivery lifecycle steps', async () => {
      (prisma.order.findUnique as jest.Mock).mockResolvedValue({ id: 'ord-100', status: 'PROCESSING' });

      await expect(
        service.updateShipmentStatus('ord-100', { status: 'DELIVERED' as any }),
      ).rejects.toThrow(BadRequestException);
      expect(prisma.$transaction).not.toHaveBeenCalled();
    });
  });
});
