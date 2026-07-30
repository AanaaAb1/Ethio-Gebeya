import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { prisma } from '@ethio-gebaya/database';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  async createReview(userId: string, dto: CreateReviewDto): Promise<any> {
    // 1. Check if product exists
    const product = await prisma.product.findUnique({
      where: { id: dto.productId },
    });
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    // 2. Verify purchase (User must have a DELIVERED order containing this product)
    const hasPurchased = await prisma.orderItem.findFirst({
      where: {
        product: { id: dto.productId },
        order: {
          buyerId: userId,
          status: 'DELIVERED',
        },
      },
    });

    if (!hasPurchased) {
      throw new BadRequestException('You can only review products you have successfully purchased and received.');
    }

    // 3. Create review
    const review = await prisma.review.create({
      data: {
        userId,
        productId: dto.productId,
        rating: dto.rating,
        comment: dto.comment,
      },
    });

    // 4. Update Product aggregate rating
    const allReviews = await prisma.review.aggregate({
      where: { productId: dto.productId },
      _avg: { rating: true },
      _count: { rating: true },
    });

    await prisma.product.update({
      where: { id: dto.productId },
      data: {
        rating: allReviews._avg.rating || 0.0,
        reviewCount: allReviews._count.rating,
      },
    });

    return review;
  }

  async getProductReviews(productId: string): Promise<any> {
    return prisma.review.findMany({
      where: { productId },
      include: {
        user: { select: { fullName: true, avatarUrl: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
