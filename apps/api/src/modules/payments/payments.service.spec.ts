import { ChapaPaymentProvider } from './providers/chapa.provider';
import { TelebirrPaymentProvider } from './providers/telebirr.provider';

describe('PaymentProviders', () => {
  let chapaProvider: ChapaPaymentProvider;
  let telebirrProvider: TelebirrPaymentProvider;

  beforeEach(() => {
    chapaProvider = new ChapaPaymentProvider();
    telebirrProvider = new TelebirrPaymentProvider();
  });

  it('should generate a valid Chapa transaction ref and checkout URL', async () => {
    const dto = {
      orderId: 'ord-123',
      amount: 500,
      provider: 'CHAPA' as const,
      customerEmail: 'test@gebaya.et',
      customerName: 'Abebe Bikila',
      returnUrl: 'http://localhost:3000/orders/ord-123',
    };

    const result = await chapaProvider.initiatePayment(dto);
    expect(result).toBeDefined();
    expect(result.provider).toBe('CHAPA');
    expect(result.status).toBe('PENDING');
    expect(result.transactionRef).toContain('CHAPA-TX-');
    expect(result.checkoutUrl).toBeDefined();
  });

  it('should generate a valid Telebirr transaction ref and checkout URL', async () => {
    const dto = {
      orderId: 'ord-456',
      amount: 1200,
      provider: 'TELEBIRR' as const,
      customerEmail: 'buyer@gebaya.et',
      customerName: 'Tigist Kebede',
      returnUrl: 'http://localhost:3000/orders/ord-456',
    };

    const result = await telebirrProvider.initiatePayment(dto);
    expect(result).toBeDefined();
    expect(result.provider).toBe('TELEBIRR');
    expect(result.status).toBe('PENDING');
    expect(result.transactionRef).toContain('TB-TX-');
    expect(result.checkoutUrl).toBeDefined();
  });
});
