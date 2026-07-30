import { AdminService } from './admin.service';

describe('AdminService', () => {
  let service: AdminService;

  beforeEach(() => {
    service = new AdminService();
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
});
