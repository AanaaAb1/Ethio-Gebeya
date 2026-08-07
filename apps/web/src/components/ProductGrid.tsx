'use client';

import React, { useEffect, useState } from 'react';
import { Star, ShoppingBag, Store, Heart } from 'lucide-react';
import { api, Product } from '@/lib/api';
import { useCommerce } from '@/context/CommerceContext';
import Link from 'next/link';

export default function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([]);
  const { addToCart } = useCommerce();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.products({ limit: 12 });
        setProducts(response.items);
      } catch (error) {
        console.error('Failed to fetch products', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <section id="catalog" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Trending Marketplace Products</h2>
          <p className="text-slate-400 text-xs sm:text-sm">Verified listings with guaranteed quality and Telebirr/Chapa checkout</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-10 text-slate-400 text-sm font-semibold">
          Loading products from the marketplace...
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-10 text-slate-400 text-sm font-semibold">
          No products found. Be the first to list!
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((prod) => (
            <div
              key={prod.id}
              className="glass-card rounded-2xl border border-white/10 overflow-hidden flex flex-col justify-between group"
            >
              <div className="relative bg-slate-900/80 h-48 border-b border-white/5 overflow-hidden">
                <img 
                  src={prod.images?.[0] || 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e'} 
                  alt={prod.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
                {prod.featured && (
                  <span className="absolute top-3 left-3 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    Featured
                  </span>
                )}
                <button className="absolute top-3 right-3 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-ethio-red transition-colors shadow-lg">
                  <Heart className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-400 mb-1">
                    <Store className="w-3 h-3 text-ethio-accent" />
                    <span>{prod.store?.name || 'Local Merchant'}</span>
                  </div>
                  <Link href={`/products/${prod.slug}`}><h3 className="font-bold text-white text-base group-hover:text-ethio-accent transition-colors line-clamp-2">{prod.name}</h3></Link>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{prod.rating || 0.0}</span>
                      <span className="text-slate-400 font-normal">({prod.reviewCount || 0})</span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-slate-400 block">Price</span>
                      <span className="text-lg font-extrabold text-white">
                        {prod.basePrice?.toLocaleString()} <span className="text-xs text-ethio-accent font-semibold">ETB</span>
                      </span>
                    </div>
                  </div>

                  <button onClick={() => addToCart(prod, prod.variants.length === 1 ? prod.variants[0] : undefined)} className="w-full py-2.5 rounded-xl bg-gradient-to-r from-ethio-accent to-emerald-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all">
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

