'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { Star, ShieldCheck, ShoppingBag, Store, MapPin, Truck, Check, CreditCard, Smartphone } from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const slugParam = (params?.slug as string) || 'authentic-habesha-kemis';
  const [selectedVariant, setSelectedVariant] = useState('v1');
  const [quantity, setQuantity] = useState(1);
  const [paymentProvider, setPaymentProvider] = useState<'TELEBIRR' | 'CHAPA' | 'COD'>('TELEBIRR');
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);

  const product = {
    name: 'Authentic Handcrafted Habesha Kemis (Cultural Dress)',
    slug: slugParam,
    storeName: 'Merkato Cultural Fashion Hub',
    storeSlug: 'merkato-cultural-fashion',
    rating: 4.9,
    reviewsCount: 84,
    basePrice: 6800,
    salePrice: 6200,
    description:
      'Hand-woven premium Ethiopian cotton cultural dress with intricate traditional embroidery (Tilf). Tailored by master weavers in Merkato, Addis Ababa.',
    subCity: 'Bole Sub-City, Addis Ababa',
    images: ['👗', '✨', '🧵'],
    variants: [
      { id: 'v1', name: 'White / Gold Embroidery (XL)', price: 6200, stock: 15 },
      { id: 'v2', name: 'White / Green Embroidery (L)', price: 6000, stock: 8 },
      { id: 'v3', name: 'White / Red Embroidery (M)', price: 5900, stock: 5 },
    ],
  };

  const activeVariant = product.variants.find((v) => v.id === selectedVariant) || product.variants[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Breadcrumb */}
      <div className="text-xs text-slate-400 flex items-center gap-2">
        <a href="/" className="hover:text-ethio-accent">Marketplace</a>
        <span>/</span>
        <a href="#catalog" className="hover:text-ethio-accent">Traditional Attire</a>
        <span>/</span>
        <span className="text-white font-medium truncate">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Image Showcase */}
        <div className="lg:col-span-6 space-y-4">
          <div className="glass-panel p-12 rounded-3xl border border-white/10 flex items-center justify-center text-9xl h-[420px] relative overflow-hidden bg-slate-900/60 shadow-2xl">
            <span>{product.images[0]}</span>
            <span className="absolute top-4 left-4 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full uppercase">
              Handwoven Ethiopian Heritage
            </span>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {product.images.map((img, idx) => (
              <div
                key={idx}
                className="glass-card p-4 rounded-xl text-3xl flex items-center justify-center cursor-pointer border border-white/10 hover:border-ethio-accent"
              >
                {img}
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Specifications & Checkout */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
              <Store className="w-4 h-4 text-ethio-accent" />
              <a href={`/stores/${product.storeSlug}`} className="hover:text-ethio-accent font-semibold text-white">
                {product.storeName}
              </a>
              <span>•</span>
              <span className="text-amber-400 font-bold flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                {product.rating} ({product.reviewsCount} reviews)
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              {product.name}
            </h1>
          </div>

          {/* Pricing Block */}
          <div className="glass-card p-4 rounded-2xl border border-white/10 flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-400 block">Unit Price</span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-white">
                  {activeVariant.price.toLocaleString()} <span className="text-sm text-ethio-accent font-bold">ETB</span>
                </span>
                {product.basePrice > activeVariant.price && (
                  <span className="text-sm text-slate-500 line-through">
                    {product.basePrice.toLocaleString()} ETB
                  </span>
                )}
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">
              In Stock ({activeVariant.stock} available)
            </span>
          </div>

          <p className="text-slate-300 text-sm leading-relaxed">{product.description}</p>

          {/* Variant Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
              Select Variant & Embroidery Pattern
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {product.variants.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedVariant(v.id)}
                  className={`p-3 rounded-xl text-left border transition-all text-xs ${
                    selectedVariant === v.id
                      ? 'bg-ethio-accent/20 border-ethio-accent text-white font-bold'
                      : 'glass-card border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="font-semibold">{v.name}</div>
                  <div className="text-[11px] text-emerald-400 font-bold">{v.price.toLocaleString()} ETB</div>
                </button>
              ))}
            </div>
          </div>

          {/* Delivery & Address Guarantee */}
          <div className="glass-card p-4 rounded-xl border border-white/5 space-y-2 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>Ships from: <strong className="text-white">{product.subCity}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-emerald-400" />
              <span>Same-day door delivery across Addis Ababa or pickup point selection</span>
            </div>
          </div>

          {/* Payment Method Selector & CTA */}
          <div className="space-y-3 pt-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
              Select Payment Method
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setPaymentProvider('TELEBIRR')}
                className={`p-3 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                  paymentProvider === 'TELEBIRR'
                    ? 'bg-amber-500/20 border-amber-400 text-white font-bold'
                    : 'glass-card border-white/10 text-slate-400'
                }`}
              >
                <Smartphone className="w-5 h-5 text-amber-400" />
                <span className="text-xs">Telebirr</span>
              </button>

              <button
                onClick={() => setPaymentProvider('CHAPA')}
                className={`p-3 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                  paymentProvider === 'CHAPA'
                    ? 'bg-emerald-500/20 border-emerald-400 text-white font-bold'
                    : 'glass-card border-white/10 text-slate-400'
                }`}
              >
                <CreditCard className="w-5 h-5 text-emerald-400" />
                <span className="text-xs">Chapa Card</span>
              </button>

              <button
                onClick={() => setPaymentProvider('COD')}
                className={`p-3 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                  paymentProvider === 'COD'
                    ? 'bg-blue-500/20 border-blue-400 text-white font-bold'
                    : 'glass-card border-white/10 text-slate-400'
                }`}
              >
                <ShoppingBag className="w-5 h-5 text-blue-400" />
                <span className="text-xs">Cash on Delivery</span>
              </button>
            </div>

            <button
              onClick={() => setCheckoutModalOpen(true)}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-ethio-accent via-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-black text-sm shadow-xl shadow-emerald-950/60 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Proceed to Instant Checkout ({activeVariant.price.toLocaleString()} ETB)</span>
            </button>
          </div>

        </div>
      </div>

      {/* Instant Checkout Modal Demo */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel p-6 rounded-3xl border border-white/20 max-w-md w-full space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-bold text-white text-lg">Confirm Order Checkout</h3>
              <button
                onClick={() => setCheckoutModalOpen(false)}
                className="text-slate-400 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex justify-between">
                <span>Product:</span>
                <span className="font-bold text-white">{product.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Variant:</span>
                <span className="text-amber-400">{activeVariant.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Payment Provider:</span>
                <span className="font-bold text-emerald-400">{paymentProvider}</span>
              </div>
              <div className="flex justify-between text-sm border-t border-white/10 pt-2 font-black text-white">
                <span>Total Amount:</span>
                <span className="text-ethio-accent">{activeVariant.price.toLocaleString()} ETB</span>
              </div>
            </div>

            <button
              onClick={() => {
                alert(`Redirecting to ${paymentProvider} gateway... Payment initiation completed!`);
                setCheckoutModalOpen(false);
              }}
              className="w-full py-3.5 rounded-xl bg-ethio-accent hover:bg-emerald-400 text-white font-bold text-xs shadow-lg transition-colors"
            >
              Complete Payment Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
