'use client';

import React from 'react';
import { Shirt, Coffee, Smartphone, Sparkles, Utensils, Tag } from 'lucide-react';

const CATEGORIES = [
  {
    id: '1',
    name: 'Habesha Traditional Attire',
    nameAm: 'ባህላዊ አልባሳት',
    count: '420+ items',
    icon: Shirt,
    color: 'from-amber-500/20 to-amber-700/10',
    borderColor: 'hover:border-amber-500/50',
  },
  {
    id: '2',
    name: 'Ethiopian Specialty Coffee',
    nameAm: 'የኢትዮጵያ ቡና',
    count: '180+ items',
    icon: Coffee,
    color: 'from-emerald-500/20 to-emerald-700/10',
    borderColor: 'hover:border-emerald-500/50',
  },
  {
    id: '3',
    name: 'Electronics & Mobiles',
    nameAm: 'ኤሌክትሮኒክስ',
    count: '850+ items',
    icon: Smartphone,
    color: 'from-blue-500/20 to-blue-700/10',
    borderColor: 'hover:border-blue-500/50',
  },
  {
    id: '4',
    name: 'Spices, Teff & Grains',
    nameAm: 'ቅመማ ቅመም እና ጤፍ',
    count: '310+ items',
    icon: Utensils,
    color: 'from-red-500/20 to-red-700/10',
    borderColor: 'hover:border-red-500/50',
  },
  {
    id: '5',
    name: 'Handicrafts & Souvenirs',
    nameAm: 'የእጅ ጥበብ',
    count: '240+ items',
    icon: Sparkles,
    color: 'from-purple-500/20 to-purple-700/10',
    borderColor: 'hover:border-purple-500/50',
  },
];

export default function FeaturedCategories() {
  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Explore Categories</h2>
          <p className="text-slate-400 text-xs sm:text-sm">Discover products sourced directly from local producers</p>
        </div>
        <a href="#categories" className="text-ethio-accent hover:underline text-xs sm:text-sm font-semibold flex items-center gap-1">
          <span>View All</span>
          <Tag className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <div
              key={cat.id}
              className={`glass-card p-5 rounded-2xl border border-white/5 cursor-pointer bg-gradient-to-br ${cat.color} ${cat.borderColor} transition-all group`}
            >
              <div className="w-12 h-12 rounded-xl bg-slate-900/80 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 text-ethio-accent" />
              </div>
              <h3 className="font-bold text-white text-sm group-hover:text-ethio-accent transition-colors">
                {cat.name}
              </h3>
              <p className="text-[11px] text-amber-400 font-semibold">{cat.nameAm}</p>
              <span className="text-[10px] text-slate-400 block mt-2">{cat.count}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
