import { JwtService } from '@nestjs/jwt';
import { prisma } from '@ethio-gebaya/database';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';

jest.mock('@ethio-gebaya/database', () => ({
  prisma: {
    user: { findFirst: jest.fn(), create: jest.fn() },
    refreshToken: { create: jest.fn() },
  },
}));

describe('AuthService', () => {
  let service: AuthService;
  let jwtService: JwtService;

  beforeEach(() => {
    jest.clearAllMocks();
    jwtService = { sign: jest.fn().mockReturnValue('token') } as unknown as JwtService;
    service = new AuthService(jwtService);
  });

  it('always assigns buyer role during public registration', async () => {
    (prisma.user.findFirst as jest.Mock).mockResolvedValue(null);
    (prisma.user.create as jest.Mock).mockResolvedValue({
      id: 'buyer-1',
      email: 'buyer@example.com',
      fullName: 'Buyer Example',
      role: 'BUYER',
      isVerified: false,
    });
    (prisma.refreshToken.create as jest.Mock).mockResolvedValue({});

    await service.register({
      email: 'buyer@example.com',
      fullName: 'Buyer Example',
      password: 'secure-password',
      role: 'ADMIN',
    } as RegisterDto & { role: string });

    expect(prisma.user.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ role: 'BUYER' }) }),
    );
  });
});
