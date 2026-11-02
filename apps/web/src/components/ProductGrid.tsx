'use client';

import { useEffect, useState } from 'react';
import { useCommerce } from '@/context/CommerceContext';
import { api, Product } from '@/lib/api';
import { formatMoney } from '@/lib/format';
import { Heart, ShoppingBag, Star, Store } from 'lucide-react';
import Link from 'next/link';

export default function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([]);
  const [savedProductIds, setSavedProductIds] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart, user } = useCommerce();

  useEffect(() => {
    let active = true;
    const search = new URLSearchParams(window.location.search).get('search')?.trim();
    setSearch(search || '');
    setLoading(true);
    setError('');

    api.products({ limit: 12, search: search || undefined })
      .then((response) => {
        if (active) setProducts(response.items);
      })
      .catch((requestError: Error) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    if (user?.role === 'BUYER') {
      api.wishlist()
        .then((items) => {
          if (active) setSavedProductIds(items.map((item) => item.id));
        })
        .catch((requestError: Error) => {
          if (active) setError(requestError.message);
        });
    } else {
      setSavedProductIds([]);
    }

    return () => {
      active = false;
    };
  }, [user]);

  async function toggleWishlist(product: Product) {
    if (!user || user.role !== 'BUYER') {
      window.location.assign('/login?next=/');
      return;
    }
    setError('');
    try {
      const result = await api.toggleWishlist(product.id);
      setSavedProductIds((current) => result.isSaved
        ? [...new Set([...current, product.id])]
        : current.filter((id) => id !== product.id));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not update wishlist.');
    }
  }

  return (
    <section id="catalog" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">{search ? `Search results for "${search}"` : 'Marketplace products'}</h2>
        <p className="text-xs text-slate-400 sm:text-sm">Browse active products from verified, approved stores.</p>
      </div>

      {error && <p role="alert" className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">{error}</p>}
      {loading ? (
        <div className="py-10 text-center text-sm font-semibold text-slate-400">Loading marketplace products...</div>
      ) : products.length === 0 ? (
        <div className="py-10 text-center text-sm font-semibold text-slate-400">{search ? 'No matching products found.' : 'No products are available yet.'}</div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => {
            const needsVariant = product.variants.length > 1;
            const price = product.variants.length === 1
              ? product.variants[0].price
              : product.salePrice ?? product.basePrice;
            const saved = savedProductIds.includes(product.id);
            return (
              <article key={product.id} className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
                <div className="relative h-48 overflow-hidden border-b border-white/5 bg-slate-900/80">
                  <img src={product.images?.[0] || 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e'} alt={product.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  {product.featured && <span className="absolute left-3 top-3 rounded-full border border-emerald-500/30 bg-emerald-500/20 px-2.5 py-1 text-[10px] font-bold uppercase text-emerald-300">Featured</span>}
                  {(!user || user.role === 'BUYER') && <button type="button" onClick={() => toggleWishlist(product)} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'} aria-pressed={saved} className={`absolute right-3 top-3 rounded-full bg-slate-900/80 p-2 shadow-lg ${saved ? 'text-rose-400' : 'text-slate-300 hover:text-rose-400'}`}>
                    <Heart className={`h-4 w-4 ${saved ? 'fill-rose-400' : ''}`} />
                  </button>}
                </div>
                <div className="flex flex-1 flex-col justify-between space-y-3 p-5">
                  <div>
                    <div className="mb-1 flex items-center gap-1 text-[11px] text-slate-400"><Store className="h-3 w-3 text-ethio-accent" /><span>{product.store?.name || 'Local merchant'}</span></div>
                    <Link href={`/products/${product.slug}`}><h3 className="line-clamp-2 text-base font-bold text-white transition-colors group-hover:text-ethio-accent">{product.name}</h3></Link>
                  </div>
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs font-bold text-amber-400"><Star className="h-3.5 w-3.5 fill-amber-400" /><span>{product.rating || 0}</span><span className="font-normal text-slate-400">({product.reviewCount || 0})</span></div>
                      <span className="font-extrabold text-white">{formatMoney(price)}</span>
                    </div>
                    {needsVariant ? (
                      <Link href={`/products/${product.slug}`} className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 py-2.5 text-xs font-bold text-white hover:bg-white/5">Choose options</Link>
                    ) : (
                      <button type="button" onClick={() => addToCart(product, product.variants[0])} className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-ethio-accent to-emerald-600 py-2.5 text-xs font-bold text-white transition-all hover:from-emerald-500 hover:to-teal-500">
                        <ShoppingBag className="h-4 w-4" />Add to cart
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
