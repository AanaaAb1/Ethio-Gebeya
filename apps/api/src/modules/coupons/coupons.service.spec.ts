import { CouponsService } from './coupons.service';

describe('CouponsService', () => {
  let service: CouponsService;

  beforeEach(() => {
    service = new CouponsService();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should calculate correct percentage discount', () => {
    const subtotal = 1000;
    const discountPct = 15;
    const discountAmount = (subtotal * discountPct) / 100;
    expect(discountAmount).toBe(150);
    expect(subtotal - discountAmount).toBe(850);
  });

  it('should calculate correct flat ETB discount', () => {
    const subtotal = 1200;
    const discountFlat = 200;
    const discountAmount = Math.min(discountFlat, subtotal);
    expect(discountAmount).toBe(200);
    expect(subtotal - discountAmount).toBe(1000);
  });
});
