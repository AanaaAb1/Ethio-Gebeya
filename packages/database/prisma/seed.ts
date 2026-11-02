import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Sample data seeding is disabled in production.');
  }

  console.log('🌱 Starting Database Seeding...');

  // --- Users ---
  const defaultPassword = await bcrypt.hash('password123', 10);

  console.log('Creating Admin User...');
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@ethiogebeya.com' },
    update: {},
    create: {
      email: 'admin@ethiogebeya.com',
      fullName: 'Super Admin',
      passwordHash: defaultPassword,
      role: 'SUPER_ADMIN',
      isVerified: true,
      phoneNumber: '+251900000000',
    },
  });

  console.log('Creating Seller Users...');
  const seller1 = await prisma.user.upsert({
    where: { email: 'seller1@ethiogebeya.com' },
    update: {},
    create: {
      email: 'seller1@ethiogebeya.com',
      fullName: 'Abebe Yirgacheffe',
      passwordHash: defaultPassword,
      role: 'SELLER',
      isVerified: true,
      phoneNumber: '+251911111111',
    },
  });

  console.log('Creating Buyer Users...');
  const buyer1 = await prisma.user.upsert({
    where: { email: 'buyer1@ethiogebeya.com' },
    update: {},
    create: {
      email: 'buyer1@ethiogebeya.com',
      fullName: 'Tigist Alemu',
      passwordHash: defaultPassword,
      role: 'BUYER',
      isVerified: true,
      phoneNumber: '+251922222222',
    },
  });

  // --- Stores ---
  console.log('Creating Stores...');
  const coffeeStore = await prisma.store.upsert({
    where: { slug: 'yirgacheffe-coffee-exporters' },
    update: {},
    create: {
      ownerId: seller1.id,
      name: 'Yirgacheffe Coffee Exporters',
      slug: 'yirgacheffe-coffee-exporters',
      description: 'Premium single origin coffee straight from the highlands of Ethiopia.',
      status: 'ACTIVE',
      tinNumber: 'TIN-0012345678',
      rating: 4.9,
      ratingCount: 120,
    },
  });

  // --- Categories ---
  console.log('Creating Categories...');
  const catCoffee = await prisma.category.upsert({
    where: { slug: 'coffee-and-spices' },
    update: {},
    create: {
      name: 'Coffee & Spices',
      slug: 'coffee-and-spices',
      description: 'Authentic Ethiopian Coffee Beans and traditional spices like Berbere and Shiro.',
      imageUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e',
    },
  });

  const catFashion = await prisma.category.upsert({
    where: { slug: 'cultural-apparel' },
    update: {},
    create: {
      name: 'Habesha Cultural Apparel',
      slug: 'cultural-apparel',
      description: 'Traditional Habesha Kemis, Netela, and modern Ethiopian fashion.',
      imageUrl: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2',
    },
  });

  // --- Products ---
  console.log('Creating Products...');
  const prodCoffee = await prisma.product.upsert({
    where: { slug: 'yirgacheffe-grade-1-500g' },
    update: {},
    create: {
      storeId: coffeeStore.id,
      categoryId: catCoffee.id,
      name: 'Yirgacheffe Single-Origin Grade 1 Coffee Beans (500g)',
      slug: 'yirgacheffe-grade-1-500g',
      description: 'The highest grade Ethiopian Yirgacheffe coffee beans. Floral and citrus notes.',
      basePrice: 1450.0,
      status: 'ACTIVE',
      featured: true,
      rating: 4.8,
      reviewCount: 45,
      images: [
        'https://images.unsplash.com/photo-1559056199-641a0ac8b55e',
        'https://images.unsplash.com/photo-1611162458324-aae1eb4129a4',
      ],
      variants: {
        create: {
          sku: 'YIRG-G1-500',
          name: '500g Bag',
          price: 1450.0,
          stock: 100,
        },
      },
    },
  });

  const prodKemis = await prisma.product.upsert({
    where: { slug: 'authentic-habesha-kemis' },
    update: {},
    create: {
      storeId: coffeeStore.id, // For demo, using same store
      categoryId: catFashion.id,
      name: 'Authentic Handcrafted Habesha Kemis',
      slug: 'authentic-habesha-kemis',
      description: 'Beautiful handwoven Habesha Kemis perfect for weddings and holidays.',
      basePrice: 6500.0,
      salePrice: 5900.0,
      status: 'ACTIVE',
      featured: true,
      rating: 5.0,
      reviewCount: 12,
      images: [
        'https://images.unsplash.com/photo-1582298538104-fe2e74cb3aa7',
      ],
      variants: {
        create: [
          { sku: 'KEMIS-MD', name: 'Medium Size', price: 6500.0, stock: 15 },
          { sku: 'KEMIS-LG', name: 'Large Size', price: 6500.0, stock: 10 },
        ],
      },
    },
  });

  console.log('✅ Database Seeding Completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
