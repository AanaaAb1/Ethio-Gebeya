import { ChapaPaymentProvider } from './providers/chapa.provider';
import { TelebirrPaymentProvider } from './providers/telebirr.provider';
import { ServiceUnavailableException } from '@nestjs/common';

describe('PaymentProviders', () => {
  let chapaProvider: ChapaPaymentProvider;
  let telebirrProvider: TelebirrPaymentProvider;
  const originalChapaSecret = process.env.CHAPA_SECRET_KEY;
  const originalFetch = global.fetch;

  beforeEach(() => {
    chapaProvider = new ChapaPaymentProvider();
    telebirrProvider = new TelebirrPaymentProvider();
    process.env.CHAPA_SECRET_KEY = 'CHASECK_TEST-placeholder';
  });

  afterAll(() => {
    global.fetch = originalFetch;
    if (originalChapaSecret === undefined) {
      delete process.env.CHAPA_SECRET_KEY;
    } else {
      process.env.CHAPA_SECRET_KEY = originalChapaSecret;
    }
  });

  it('fails closed when Chapa credentials are not configured', async () => {
    const dto = {
      orderId: 'ord-123',
      amount: 500,
      provider: 'CHAPA' as const,
      customerEmail: 'test@gebaya.et',
      customerName: 'Abebe Bikila',
      returnUrl: 'http://localhost:3000/orders/ord-123',
    };

    await expect(chapaProvider.initiatePayment(dto)).rejects.toThrow(ServiceUnavailableException);
  });

  it('fails closed until Telebirr merchant integration is implemented', async () => {
    const dto = {
      orderId: 'ord-456',
      amount: 1200,
      provider: 'TELEBIRR' as const,
      customerEmail: 'buyer@gebaya.et',
      customerName: 'Tigist Kebede',
      returnUrl: 'http://localhost:3000/orders/ord-456',
    };

    await expect(telebirrProvider.initiatePayment(dto)).rejects.toThrow(ServiceUnavailableException);
  });

  it('initializes Chapa checkout through its authenticated API', async () => {
    process.env.CHAPA_SECRET_KEY = 'CHASECK_TEST_a_realistic_test_secret_key';
    global.fetch = jest.fn(async (_input, init) => {
      const request = JSON.parse(String(init?.body));
      return {
        ok: true,
        status: 200,
        json: async () => ({
          status: 'success',
          data: {
            tx_ref: request.tx_ref,
            checkout_url: 'https://checkout.chapa.co/checkout/sample',
          },
        }),
      } as Response;
    });

    const result = await chapaProvider.initiatePayment({
      orderId: 'ord-789',
      amount: 500,
      provider: 'CHAPA',
      customerEmail: 'buyer@example.com',
      customerName: 'Abebe Bikila',
      returnUrl: 'http://localhost:3000/orders/ord-789',
    });

    expect(result.provider).toBe('CHAPA');
    expect(result.status).toBe('PENDING');
    expect(result.checkoutUrl).toContain('https://');
    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.chapa.co/v1/transaction/initialize',
      expect.objectContaining({ method: 'POST' }),
    );
  });
});
