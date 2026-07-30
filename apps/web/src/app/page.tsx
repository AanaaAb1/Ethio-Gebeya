'use client';

import React from 'react';
import HeroBanner from '@/components/HeroBanner';
import FeaturedCategories from '@/components/FeaturedCategories';
import ProductGrid from '@/components/ProductGrid';
import PaymentPartners from '@/components/PaymentPartners';

export default function HomePage() {
  return (
    <div className="space-y-12 pb-16">
      <HeroBanner />
      <FeaturedCategories />
      <PaymentPartners />
      <ProductGrid />
    </div>
  );
}
