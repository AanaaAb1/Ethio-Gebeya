import React from 'react';
import Link from 'next/link';
import { ShoppingBag, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-16 space-y-6">
      <div className="w-20 h-20 rounded-full bg-ethio-accent/10 border border-ethio-accent/30 flex items-center justify-center text-ethio-accent">
        <ShoppingBag className="w-10 h-10" />
      </div>
      
      <div className="space-y-2 max-w-md">
        <h1 className="text-4xl font-extrabold text-white">404 — Page Not Found</h1>
        <p className="text-slate-400 text-sm">
          The marketplace page or resource you are looking for does not exist or has been moved.
        </p>
      </div>

      <Link
        href="/"
        className="px-6 py-3 rounded-xl bg-ethio-accent hover:bg-emerald-600 text-ethio-dark font-bold text-xs flex items-center gap-2 transition shadow-lg"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Ethio Gebeya Storefront</span>
      </Link>
    </div>
  );
}
