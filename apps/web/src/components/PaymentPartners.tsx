'use client';

import React, { useEffect, useState } from 'react';
import { CreditCard, Smartphone } from 'lucide-react';
import { PaymentProviderAvailability, api } from '@/lib/api';

export default function PaymentPartners() {
  const [providers, setProviders] = useState<PaymentProviderAvailability | null>(null);
  const [availabilityError, setAvailabilityError] = useState('');

  useEffect(() => {
    api.paymentProviders()
      .then(setProviders)
      .catch((error: Error) => setAvailabilityError(error.message));
  }, []);

  return (
    <section className="py-12 bg-slate-950/60 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">Localized Payment Engine</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Payment provider availability</h2>
          <p className="mx-auto mt-1 max-w-xl text-xs text-slate-400 sm:text-sm">
            Checkout enables only providers that are configured and ready to verify payments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 max-w-2xl mx-auto">
          <div className="glass-card p-4 rounded-2xl border border-white/10 flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Smartphone className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="font-bold text-white block text-sm">Telebirr</span>
              <span className="text-[11px] text-slate-400">{providers?.TELEBIRR ? 'Available' : 'Not available'}</span>
            </div>
          </div>

          <div className="glass-card p-4 rounded-2xl border border-white/10 flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <CreditCard className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="font-bold text-white block text-sm">Chapa</span>
              <span className="text-[11px] text-slate-400">{availabilityError || (providers ? providers.CHAPA ? 'Configured' : 'Requires merchant credentials' : 'Checking configuration...')}</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
