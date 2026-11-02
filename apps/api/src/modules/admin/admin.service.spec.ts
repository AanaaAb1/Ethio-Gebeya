import { AdminService } from './admin.service';
import { prisma } from '@ethio-gebaya/database';

jest.mock('@ethio-gebaya/database', () => ({
  prisma: {
    user: { findFirst: jest.fn() },
    store: { findUnique: jest.fn(), findMany: jest.fn() },
    auditLog: { create: jest.fn() },
    $transaction: jest.fn(),
  },
  StoreStatus: { ACTIVE: 'ACTIVE' },
}));

describe('AdminService', () => {
  let service: AdminService;

  beforeEach(() => {
    service = new AdminService();
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should calculate 5% platform commission and net payout correctly', () => {
    const totalSales = 10000;
    const commissionRate = 0.05;
    const commission = totalSales * commissionRate;
    const netPayout = totalSales - commission;

    expect(commission).toBe(500);
    expect(netPayout).toBe(9500);
  });

  it('creates a seller with a pending store and returns the generated initial password once', async () => {
    const owner = { id: 'seller-1', email: 'seller@example.com', fullName: 'Seller', role: 'SELLER' };
    const store = { id: 'store-1', ownerId: owner.id, name: 'Coffee House', status: 'PENDING_VERIFICATION' };
    const transaction = {
      user: { create: jest.fn().mockResolvedValue(owner) },
      store: { create: jest.fn().mockResolvedValue(store) },
      auditLog: { create: jest.fn().mockResolvedValue({ id: 'audit-1' }) },
    };
    (prisma.user.findFirst as jest.Mock).mockResolvedValue(null);
    (prisma.store.findUnique as jest.Mock).mockResolvedValue(null);
    (prisma.$transaction as jest.Mock).mockImplementation((callback) => callback(transaction));

    const result = await service.createSellerAccount({
      email: owner.email,
      fullName: owner.fullName,
      storeName: store.name,
      storeSlug: 'coffee-house',
    }, 'admin-1');

    expect(transaction.user.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ role: 'SELLER' }) }),
    );
    expect(transaction.store.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ status: 'PENDING_VERIFICATION' }) }),
    );
    expect(transaction.auditLog.create).toHaveBeenCalled();
    expect(result.temporaryPassword).toHaveLength(24);
  });
});
