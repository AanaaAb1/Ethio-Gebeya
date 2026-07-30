'use client';

import React from 'react';
import { CreditCard, Smartphone, ShieldCheck, Banknote } from 'lucide-react';

export default function PaymentPartners() {
  return (
    <section className="py-12 bg-slate-950/60 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">Localized Payment Engine</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Seamless Payments Across Ethiopia</h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto mt-1">
            Built-in multi-gateway orchestration supporting mobile wallets, debit cards, and cash on delivery.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
          <div className="glass-card p-4 rounded-2xl border border-white/10 flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Smartphone className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="font-bold text-white block text-sm">Telebirr</span>
              <span className="text-[11px] text-slate-400">Mobile Wallet Instant</span>
            </div>
          </div>

          <div className="glass-card p-4 rounded-2xl border border-white/10 flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <CreditCard className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="font-bold text-white block text-sm">Chapa</span>
              <span className="text-[11px] text-slate-400">Local & Int. Cards</span>
            </div>
          </div>

          <div className="glass-card p-4 rounded-2xl border border-white/10 flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="font-bold text-white block text-sm">CBE Birr</span>
              <span className="text-[11px] text-slate-400">Bank Direct Pay</span>
            </div>
          </div>

          <div className="glass-card p-4 rounded-2xl border border-white/10 flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
              <Banknote className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="font-bold text-white block text-sm">Cash on Delivery</span>
              <span className="text-[11px] text-slate-400">Doorstep Verification</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
