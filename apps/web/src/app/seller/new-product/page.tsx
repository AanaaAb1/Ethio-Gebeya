'use client';

import React, { useState } from 'react';
import { Plus, ArrowLeft, Package, Check, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function NewProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    basePrice: '',
    salePrice: '',
    categoryId: 'cat-coffee',
    initialStock: '20',
    imageUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push('/seller/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-ethio-dark text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <Link
            href="/seller/dashboard"
            className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Merchant Dashboard
          </Link>
          <span className="text-xs text-ethio-accent font-bold uppercase tracking-wider">
            Vendor Product Listing
          </span>
        </div>

        <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
          <div className="space-y-1">
            <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
              <Package className="w-7 h-7 text-ethio-accent" /> Add New Product Listing
            </h1>
            <p className="text-xs text-slate-400">
              List your authentic Ethiopian product to buyers across the nationwide marketplace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Product Title / Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Yirgacheffe Single-Origin Specialty Coffee Beans (500g)"
                value={formData.name}
                onChange={(e) => {
                  const val = e.target.value;
                  setFormData({
                    ...formData,
                    name: val,
                    slug: val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
                  });
                }}
                className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ethio-accent"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Product Slug (URL Path)
                </label>
                <input
                  type="text"
                  required
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-400 font-mono focus:outline-none focus:border-ethio-accent"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Category *
                </label>
                <select
                  value={formData.categoryId}
                  onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                  className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ethio-accent"
                >
                  <option value="cat-coffee">Coffee & Spices (ቡና እና ቅመማቅመም)</option>
                  <option value="cat-fashion">Habesha Cultural Apparel (ባህላዊ አልባሳት)</option>
                  <option value="cat-food">Traditional Foods & Teff (እህል እና ጤፍ)</option>
                  <option value="cat-crafts">Handicrafts & Leather (የእጅ ጥበብ)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Base Price (ETB) *
                </label>
                <input
                  type="number"
                  required
                  placeholder="1450"
                  value={formData.basePrice}
                  onChange={(e) => setFormData({ ...formData, basePrice: e.target.value })}
                  className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-ethio-accent"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Sale Price (Optional ETB)
                </label>
                <input
                  type="number"
                  placeholder="1250"
                  value={formData.salePrice}
                  onChange={(e) => setFormData({ ...formData, salePrice: e.target.value })}
                  className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-ethio-accent"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Initial Stock Units *
                </label>
                <input
                  type="number"
                  required
                  placeholder="50"
                  value={formData.initialStock}
                  onChange={(e) => setFormData({ ...formData, initialStock: e.target.value })}
                  className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-ethio-accent"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Detailed Product Description *
              </label>
              <textarea
                rows={4}
                required
                placeholder="Describe origin, materials, quality specs..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ethio-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Primary Image URL
              </label>
              <input
                type="url"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-400 font-mono focus:outline-none focus:border-ethio-accent"
              />
            </div>

            <div className="pt-4 flex justify-end gap-3">
              <Link
                href="/seller/dashboard"
                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs rounded-xl transition"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 bg-ethio-accent hover:bg-emerald-600 text-ethio-dark font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2"
              >
                {loading ? 'Publishing...' : 'Publish Product Listing'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
