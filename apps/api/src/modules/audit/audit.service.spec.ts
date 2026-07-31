import { Test, TestingModule } from '@nestjs/testing';
import { AuditService } from './audit.service';
import { prisma } from '@ethio-gebaya/database';

jest.mock('@ethio-gebaya/database', () => ({
  prisma: {
    auditLog: {
      findMany: jest.fn(),
    },
  },
}));

describe('AuditService', () => {
  let service: AuditService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuditService],
    }).compile();

    service = module.get<AuditService>(AuditService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getAuditLogs', () => {
    it('should return a list of audit logs', async () => {
      const mockLogs = [
        { id: '1', action: 'CREATE', resource: 'user', details: {} },
      ];
      (prisma.auditLog.findMany as jest.Mock).mockResolvedValue(mockLogs);

      const result = await service.getAuditLogs(10, 0);

      expect(result).toEqual(mockLogs);
      expect(prisma.auditLog.findMany).toHaveBeenCalledWith({
        take: 10,
        skip: 0,
        orderBy: { createdAt: 'desc' },
        include: { user: { select: { fullName: true, email: true } } },
      });
    });
  });
});
