import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { prisma } from '@ethio-gebaya/database';
import { CreateCouponDto } from './dto/create-coupon.dto';
import { ValidateCouponDto } from './dto/validate-coupon.dto';

@Injectable()
export class CouponsService {
  async createCoupon(dto: CreateCouponDto): Promise<any> {
    const existing = await prisma.coupon.findUnique({
      where: { code: dto.code.toUpperCase() },
    });

    if (existing) {
      throw new ConflictException(`Coupon code '${dto.code}' already exists`);
    }

    return prisma.coupon.create({
      data: {
        code: dto.code.toUpperCase(),
        discountPct: dto.discountPct ?? null,
        discountFlat: dto.discountFlat ?? null,
        minOrderAmt: dto.minOrderAmt ?? 0,
        validFrom: new Date(dto.validFrom),
        validUntil: new Date(dto.validUntil),
        usageLimit: dto.usageLimit ?? 100,
        isActive: dto.isActive ?? true,
      },
    });
  }

  async getAllCoupons(): Promise<any> {
    return prisma.coupon.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async validateCoupon(dto: ValidateCouponDto): Promise<any> {
    const coupon = await prisma.coupon.findUnique({
      where: { code: dto.code.toUpperCase() },
    });

    if (!coupon || !coupon.isActive) {
      throw new NotFoundException('Invalid or inactive coupon code');
    }

    const now = new Date();
    if (now < coupon.validFrom || now > coupon.validUntil) {
      throw new BadRequestException('Coupon code has expired or is not yet valid');
    }

    if (coupon.timesUsed >= coupon.usageLimit) {
      throw new BadRequestException('Coupon usage limit reached');
    }

    if (dto.orderSubtotal < coupon.minOrderAmt) {
      throw new BadRequestException(
        `Minimum order amount of ${coupon.minOrderAmt} ETB required for coupon '${coupon.code}'`
      );
    }

    let discountAmount = 0;
    if (coupon.discountPct) {
      discountAmount = (dto.orderSubtotal * coupon.discountPct) / 100;
    } else if (coupon.discountFlat) {
      discountAmount = Math.min(coupon.discountFlat, dto.orderSubtotal);
    }

    return {
      valid: true,
      code: coupon.code,
      discountAmount,
      finalSubtotal: Math.max(0, dto.orderSubtotal - discountAmount),
      message: `Coupon applied successfully! You saved ${discountAmount.toFixed(2)} ETB`,
    };
  }

  async toggleCouponStatus(id: string, isActive: boolean): Promise<any> {
    const coupon = await prisma.coupon.findUnique({ where: { id } });
    if (!coupon) {
      throw new NotFoundException('Coupon not found');
    }

    return prisma.coupon.update({
      where: { id },
      data: { isActive },
    });
  }
}
