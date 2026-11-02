import { Injectable, NotFoundException } from '@nestjs/common';
import { prisma } from '@ethio-gebaya/database';
import { ToggleWishlistDto } from './dto/toggle-wishlist.dto';

@Injectable()
export class WishlistService {
  async toggleWishlistItem(userId: string, dto: ToggleWishlistDto): Promise<any> {
    const product = await prisma.product.findUnique({
      where: { id: dto.productId },
      include: { store: { select: { status: true } } },
    });
    if (!product || product.status !== 'ACTIVE' || product.store.status !== 'ACTIVE') {
      throw new NotFoundException('Product not found');
    }

    const existing = await prisma.wishlist.findUnique({
      where: {
        userId_productId: {
          userId,
          productId: dto.productId,
        },
      },
    });

    if (existing) {
      // Remove from wishlist
      await prisma.wishlist.delete({
        where: { id: existing.id },
      });
      return { message: 'Removed from wishlist', isSaved: false };
    } else {
      // Add to wishlist
      await prisma.wishlist.create({
        data: {
          userId,
          productId: dto.productId,
        },
      });
      return { message: 'Added to wishlist', isSaved: true };
    }
  }

  async getMyWishlist(userId: string): Promise<any> {
    const items = await prisma.wishlist.findMany({
      where: {
        userId,
        product: { status: 'ACTIVE', store: { status: 'ACTIVE' } },
      },
      include: {
        product: {
          include: {
            store: { select: { name: true, slug: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return items.map((w) => w.product);
  }
}
