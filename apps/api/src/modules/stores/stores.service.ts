import { Injectable, ConflictException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { prisma } from '@ethio-gebaya/database';
import { CreateStoreDto } from './dto/create-store.dto';

@Injectable()
export class StoresService {
  async createStore(ownerId: string, dto: CreateStoreDto): Promise<any> {
    const [existingSlug, owner, existingStore] = await Promise.all([
      prisma.store.findUnique({ where: { slug: dto.slug } }),
      prisma.user.findUnique({ where: { id: dto.ownerId }, select: { id: true, role: true } }),
      prisma.store.findFirst({ where: { ownerId: dto.ownerId }, select: { id: true } }),
    ]);

    if (existingSlug) {
      throw new ConflictException(`Store slug '${dto.slug}' is already taken`);
    }
    if (!owner || owner.role !== 'SELLER') {
      throw new ForbiddenException('Stores can only be created for existing seller accounts.');
    }
    if (existingStore) {
      throw new ConflictException('This seller already owns a store.');
    }

    const store = await prisma.store.create({
      data: {
        ownerId: owner.id,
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

    if (!store || store.status !== 'ACTIVE') {
      throw new NotFoundException(`Store with slug '${slug}' not found`);
    }

    return store;
  }
}
