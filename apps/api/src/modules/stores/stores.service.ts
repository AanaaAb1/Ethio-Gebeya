import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { prisma } from '@ethio-gebaya/database';
import { CreateStoreDto } from './dto/create-store.dto';

@Injectable()
export class StoresService {
  async createStore(ownerId: string, dto: CreateStoreDto): Promise<any> {
    const existingSlug = await prisma.store.findUnique({
      where: { slug: dto.slug },
    });

    if (existingSlug) {
      throw new ConflictException(`Store slug '${dto.slug}' is already taken`);
    }

    const store = await prisma.store.create({
      data: {
        ownerId,
        name: dto.name,
        slug: dto.slug,
        description: dto.description,
        tinNumber: dto.tinNumber,
      },
    });

    return store;
  }

  async findAllActiveStores(): Promise<any> {
    return prisma.store.findMany({
      where: { status: 'ACTIVE' },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        logoUrl: true,
        rating: true,
        ratingCount: true,
        createdAt: true,
      },
    });
  }

  async findBySlug(slug: string): Promise<any> {
    const store = await prisma.store.findUnique({
      where: { slug },
      include: {
        products: {
          take: 20,
          where: { status: 'ACTIVE' },
        },
      },
    });

    if (!store) {
      throw new NotFoundException(`Store with slug '${slug}' not found`);
    }

    return store;
  }
}
