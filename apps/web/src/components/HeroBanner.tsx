'use client';

import React from 'react';
import { ArrowRight, Shield, Zap, Sparkles, CheckCircle2 } from 'lucide-react';

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-ethio-hero py-16 lg:py-24 border-b border-white/10">
      {/* Background glow graphics */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[400px] h-[200px] bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Vision & Pitch */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-ethio text-emerald-300 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Next-Gen Enterprise E-Commerce Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              Ethiopia’s Multi-Vendor Marketplace <br />
              <span className="bg-gradient-to-r from-ethio-accent via-emerald-300 to-amber-300 bg-clip-text text-transparent">
                Built for Local & Global Scale
              </span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Connect directly with verified local merchants, traditional artisans in Merkato, and top Ethiopian brands. Instant payments with <span className="text-amber-300 font-semibold">Telebirr</span> & <span className="text-emerald-400 font-semibold">Chapa</span>, with fast door-to-door delivery.
            </p>

            {/* Feature badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs text-slate-300 glass-card px-3 py-2 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-ethio-accent flex-shrink-0" />
                <span>Instant Telebirr Pay</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 glass-card px-3 py-2 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-ethio-accent flex-shrink-0" />
                <span>Chapa Card Gateway</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 glass-card px-3 py-2 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-ethio-accent flex-shrink-0" />
                <span>Sub-city Delivery</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#catalog"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-ethio-accent to-emerald-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold text-sm shadow-xl shadow-emerald-950/60 flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
              >
                <span>Explore Marketplace</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#seller-onboarding"
                className="px-6 py-3.5 rounded-xl glass-panel hover:bg-slate-800/80 text-white font-semibold text-sm border border-slate-700 transition-all"
              >
                Open Merchant Store
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Card / Marketplace Preview */}
          <div className="lg:col-span-5 relative">
            <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-2xl space-y-6 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-bold text-white text-lg">Live Marketplace Activity</h3>
                  <p className="text-xs text-slate-400">Addis Ababa & Regional Hubs</p>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live Sync
                </span>
              </div>

              {/* Sample Merchant Showcase Card */}
              <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Merchant Store</span>
                  <span className="text-amber-400 font-semibold">★ 4.9 (128 reviews)</span>
                </div>
                <div className="font-semibold text-white">Yirgacheffe Special Reserve Coffee (1KG)</div>
                <div className="flex items-center justify-between pt-1">
                  <div>
                    <span className="text-xs text-slate-400 block">Price</span>
                    <span className="text-xl font-extrabold text-ethio-accent">1,250 ETB</span>
                  </div>
                  <button className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors">
                    Buy with Telebirr
                  </button>
                </div>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-3 gap-2 text-center pt-2">
                <div className="glass-card p-3 rounded-xl">
                  <div className="text-lg font-bold text-white">1,500+</div>
                  <div className="text-[11px] text-slate-400">Active Stores</div>
                </div>
                <div className="glass-card p-3 rounded-xl">
                  <div className="text-lg font-bold text-emerald-400">99.8%</div>
                  <div className="text-[11px] text-slate-400">Payout Rate</div>
                </div>
                <div className="glass-card p-3 rounded-xl">
                  <div className="text-lg font-bold text-amber-400">&lt; 24 Hrs</div>
                  <div className="text-[11px] text-slate-400">Addis Delivery</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
