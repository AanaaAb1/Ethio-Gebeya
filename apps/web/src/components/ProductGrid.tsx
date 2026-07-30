'use client';

import React from 'react';
import { Star, ShoppingBag, Store, Heart } from 'lucide-react';

const PRODUCTS = [
  {
    id: 'p1',
    name: 'Authentic Handcrafted Habesha Kemis (Dress)',
    storeName: 'Merkato Cultural Fashion',
    price: 6800,
    rating: 4.9,
    reviews: 84,
    badge: 'Popular',
    image: '👗',
  },
  {
    id: 'p2',
    name: 'Yirgacheffe Single-Origin Grade 1 Coffee Beans',
    storeName: 'Abyssinia Roast & Export',
    price: 1450,
    rating: 5.0,
    reviews: 210,
    badge: 'Best Seller',
    image: '☕',
  },
  {
    id: 'p3',
    name: 'Premium Magam Pure White Teff (25KG Bag)',
    storeName: 'Shoa Grain Wholesalers',
    price: 4900,
    rating: 4.8,
    reviews: 62,
    badge: 'Direct Grain',
    image: '🌾',
  },
  {
    id: 'p4',
    name: 'Traditional Ethiopian Jebena Coffee Pot (Clay)',
    storeName: 'Merkato Artisans Guild',
    price: 850,
    rating: 4.7,
    reviews: 45,
    badge: 'Handmade',
    image: '🏺',
  },
];

export default function ProductGrid() {
  return (
    <section id="catalog" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Trending Marketplace Products</h2>
          <p className="text-slate-400 text-xs sm:text-sm">Verified listings with guaranteed quality and Telebirr/Chapa checkout</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PRODUCTS.map((prod) => (
          <div
            key={prod.id}
            className="glass-card rounded-2xl border border-white/10 overflow-hidden flex flex-col justify-between group"
          >
            {/* Card Header & Visual */}
            <div className="relative bg-slate-900/80 p-8 flex items-center justify-center text-6xl h-48 border-b border-white/5">
              <span className="group-hover:scale-125 transition-transform duration-300">
                {prod.image}
              </span>
              <span className="absolute top-3 left-3 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                {prod.badge}
              </span>
              <button className="absolute top-3 right-3 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-ethio-red transition-colors">
                <Heart className="w-4 h-4" />
              </button>
            </div>

            {/* Content Details */}
            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-[11px] text-slate-400 mb-1">
                  <Store className="w-3 h-3 text-ethio-accent" />
                  <span>{prod.storeName}</span>
                </div>
                <h3 className="font-bold text-white text-base group-hover:text-ethio-accent transition-colors line-clamp-2">
                  {prod.name}
                </h3>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{prod.rating}</span>
                    <span className="text-slate-400 font-normal">({prod.reviews})</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-400 block">Price</span>
                    <span className="text-lg font-extrabold text-white">
                      {prod.price.toLocaleString()} <span className="text-xs text-ethio-accent font-semibold">ETB</span>
                    </span>
                  </div>
                </div>

                <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-ethio-accent to-emerald-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all">
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
