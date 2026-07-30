'use client';

import React, { useState } from 'react';
import { ShoppingBag, MapPin, CreditCard, Smartphone, CheckCircle, ArrowRight, ShieldCheck, Truck, Tag } from 'lucide-react';

export default function CheckoutPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState(false);

  // Address Form State
  const [address, setAddress] = useState({
    recipientName: 'Abebe Bikila',
    phoneNumber: '+251911234567',
    region: 'Addis Ababa',
    subCity: 'Bole',
    woreda: 'Woreda 03',
    landmark: 'Behind Friendship City Center, near Edna Mall',
  });

  const [paymentMethod, setPaymentMethod] = useState<'TELEBIRR' | 'CHAPA' | 'CBE_BIRR' | 'COD'>('TELEBIRR');

  // Coupon State
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountAmount: number } | null>(null);
  const [couponError, setCouponError] = useState('');

  // Cart Mock Data
  const cartItems = [
    {
      id: '1',
      name: 'Yirgacheffe Single-Origin Coffee Beans (500g Bag)',
      variant: 'Whole Bean Grade 1',
      unitPrice: 1450,
      quantity: 2,
    },
    {
      id: '2',
      name: 'Handcrafted Habesha Kemis Cultural Dress',
      variant: 'White / Gold Embroidery (XL)',
      unitPrice: 6200,
      quantity: 1,
    },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const shippingFee = address.region.toLowerCase().includes('addis') ? 150 : 350;
  const discountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const totalAmount = Math.max(0, subtotal + shippingFee - discountAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const code = couponCode.trim().toUpperCase();

    if (code === 'ETHIO2026') {
      const discount = (subtotal * 15) / 100;
      setAppliedCoupon({ code, discountAmount: discount });
    } else if (code === 'TELEBIRR100') {
      setAppliedCoupon({ code, discountAmount: 100 });
    } else {
      setCouponError('Invalid coupon code. Try "ETHIO2026" for 15% OFF!');
    }
  };

  const handlePlaceOrder = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      window.location.href = '/orders/eg-ord-883921';
    }, 1500);
  };

  const subCities = [
    'Bole',
    'Kirkos',
    'Yeka',
    'Lideta',
    'Arada',
    'Addis Ketema (Merkato)',
    'Gullele',
    'Nifas Silk-Lafto',
    'Kolfe Keranio',
    'Akaki Kality',
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Checkout Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <h1 className="text-3xl font-black text-white">Express Checkout</h1>
          <p className="text-xs text-slate-400">Localized Ethiopian Delivery & Direct Mobile Money Integration</p>
        </div>

        {/* Step Indicator */}
        <div className="hidden sm:flex items-center gap-4 text-xs">
          <div className={`flex items-center gap-2 ${step >= 1 ? 'text-ethio-accent font-bold' : 'text-slate-500'}`}>
            <span className="w-6 h-6 rounded-full bg-ethio-accent/20 border border-ethio-accent flex items-center justify-center text-xs">1</span>
            <span>Delivery Address</span>
          </div>
          <span className="text-slate-600">—</span>
          <div className={`flex items-center gap-2 ${step >= 2 ? 'text-ethio-accent font-bold' : 'text-slate-500'}`}>
            <span className="w-6 h-6 rounded-full bg-ethio-accent/20 border border-ethio-accent flex items-center justify-center text-xs">2</span>
            <span>Payment Method</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Multi-Step Forms */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* STEP 1: Address Selection */}
          {step === 1 && (
            <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-5">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-amber-400" />
                <div>
                  <h2 className="text-lg font-bold text-white">Ethiopian Delivery Location</h2>
                  <p className="text-xs text-slate-400">Specify your region, sub-city, and local landmark</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="text-slate-300 font-semibold mb-1 block">Recipient Full Name</label>
                  <input
                    type="text"
                    value={address.recipientName}
                    onChange={(e) => setAddress({ ...address, recipientName: e.target.value })}
                    className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-ethio-accent"
                  />
                </div>

                <div>
                  <label className="text-slate-300 font-semibold mb-1 block">Phone Number (+251 format)</label>
                  <input
                    type="text"
                    value={address.phoneNumber}
                    onChange={(e) => setAddress({ ...address, phoneNumber: e.target.value })}
                    className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-ethio-accent font-mono"
                  />
                </div>

                <div>
                  <label className="text-slate-300 font-semibold mb-1 block">Region / City</label>
                  <select
                    value={address.region}
                    onChange={(e) => setAddress({ ...address, region: e.target.value })}
                    className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-ethio-accent"
                  >
                    <option value="Addis Ababa">Addis Ababa</option>
                    <option value="Hawassa">Hawassa</option>
                    <option value="Dire Dawa">Dire Dawa</option>
                    <option value="Bahir Dar">Bahir Dar</option>
                    <option value="Adama">Adama</option>
                    <option value="Mekelle">Mekelle</option>
                    <option value="Gondar">Gondar</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-300 font-semibold mb-1 block">Sub-City (Kifle Ketema)</label>
                  <select
                    value={address.subCity}
                    onChange={(e) => setAddress({ ...address, subCity: e.target.value })}
                    className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-ethio-accent"
                  >
                    {subCities.map((sc) => (
                      <option key={sc} value={sc}>{sc}</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-slate-300 font-semibold mb-1 block">Landmark & House Description</label>
                  <input
                    type="text"
                    value={address.landmark}
                    onChange={(e) => setAddress({ ...address, landmark: e.target.value })}
                    placeholder="e.g. Behind Friendship Center, House No. 402"
                    className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-ethio-accent"
                  />
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-ethio-accent to-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <span>Continue to Payment Method</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* STEP 2: Payment Provider Selection */}
          {step === 2 && (
            <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-ethio-accent" />
                  <div>
                    <h2 className="text-lg font-bold text-white">Select Local Payment Gateway</h2>
                    <p className="text-xs text-slate-400">Direct integration with Ethiopian financial providers</p>
                  </div>
                </div>
                <button onClick={() => setStep(1)} className="text-xs text-ethio-accent hover:underline">Change Address</button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                
                {/* Telebirr */}
                <div
                  onClick={() => setPaymentMethod('TELEBIRR')}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 ${
                    paymentMethod === 'TELEBIRR'
                      ? 'bg-amber-500/20 border-amber-400 text-white shadow-lg'
                      : 'glass-card border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <Smartphone className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
                  <div className="space-y-1">
                    <div className="font-bold text-sm text-white flex items-center gap-2">
                      <span>Telebirr</span>
                      <span className="bg-amber-500/30 text-amber-300 text-[10px] px-2 py-0.5 rounded-full font-bold">Instant USSD</span>
                    </div>
                    <p className="text-[11px] text-slate-400">Ethio Telecom official wallet. Push notification to phone.</p>
                  </div>
                </div>

                {/* Chapa */}
                <div
                  onClick={() => setPaymentMethod('CHAPA')}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 ${
                    paymentMethod === 'CHAPA'
                      ? 'bg-emerald-500/20 border-emerald-400 text-white shadow-lg'
                      : 'glass-card border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <CreditCard className="w-6 h-6 text-emerald-400 shrink-0 mt-1" />
                  <div className="space-y-1">
                    <div className="font-bold text-sm text-white flex items-center gap-2">
                      <span>Chapa</span>
                      <span className="bg-emerald-500/30 text-emerald-300 text-[10px] px-2 py-0.5 rounded-full font-bold">Visa / Master / Birr</span>
                    </div>
                    <p className="text-[11px] text-slate-400">Accept local debit cards, international cards & mobile money.</p>
                  </div>
                </div>

                {/* CBE Birr */}
                <div
                  onClick={() => setPaymentMethod('CBE_BIRR')}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 ${
                    paymentMethod === 'CBE_BIRR'
                      ? 'bg-blue-500/20 border-blue-400 text-white shadow-lg'
                      : 'glass-card border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <ShieldCheck className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
                  <div className="space-y-1">
                    <div className="font-bold text-sm text-white">CBE Birr</div>
                    <p className="text-[11px] text-slate-400">Commercial Bank of Ethiopia digital account.</p>
                  </div>
                </div>

                {/* Cash on Delivery */}
                <div
                  onClick={() => setPaymentMethod('COD')}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 ${
                    paymentMethod === 'COD'
                      ? 'bg-purple-500/20 border-purple-400 text-white shadow-lg'
                      : 'glass-card border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <Truck className="w-6 h-6 text-purple-400 shrink-0 mt-1" />
                  <div className="space-y-1">
                    <div className="font-bold text-sm text-white">Cash on Delivery</div>
                    <p className="text-[11px] text-slate-400">Pay cash directly to courier upon door delivery.</p>
                  </div>
                </div>

              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={loading}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-ethio-accent via-emerald-500 to-teal-600 hover:from-emerald-400 text-white font-black text-sm shadow-xl flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
              >
                {loading ? (
                  <span>Initiating {paymentMethod} Transaction...</span>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>Authorize & Confirm Order ({totalAmount.toLocaleString()} ETB)</span>
                  </>
                )}
              </button>
            </div>
          )}

        </div>

        {/* Right Column: Order Summary Box */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-5">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <ShoppingBag className="w-5 h-5 text-ethio-accent" />
              <h3 className="font-bold text-white text-base">Order Summary</h3>
            </div>

            <div className="divide-y divide-white/5 space-y-3">
              {cartItems.map((item) => (
                <div key={item.id} className="pt-3 flex items-start justify-between text-xs">
                  <div>
                    <h4 className="font-bold text-white">{item.name}</h4>
                    <p className="text-[11px] text-slate-400">{item.variant} • Qty: {item.quantity}</p>
                  </div>
                  <span className="font-bold text-ethio-accent">
                    {(item.unitPrice * item.quantity).toLocaleString()} ETB
                  </span>
                </div>
              ))}
            </div>

            {/* Coupon Code Redeem Input */}
            <div className="pt-2">
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Promo Code (e.g. ETHIO2026)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="w-full bg-slate-900/80 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 uppercase focus:outline-none focus:border-ethio-accent font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl transition border border-white/10"
                >
                  Apply
                </button>
              </form>
              {couponError && <p className="text-[11px] text-red-400 mt-1.5">{couponError}</p>}
              {appliedCoupon && (
                <p className="text-[11px] text-emerald-400 mt-1.5 font-semibold flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" /> Code {appliedCoupon.code} applied (-{appliedCoupon.discountAmount.toLocaleString()} ETB)
                </p>
              )}
            </div>

            <div className="border-t border-white/10 pt-4 space-y-2 text-xs text-slate-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{subtotal.toLocaleString()} ETB</span>
              </div>
              <div className="flex justify-between">
                <span>Door Delivery ({address.subCity})</span>
                <span className="text-emerald-400 font-semibold">{shippingFee} ETB</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-emerald-400 font-bold">
                  <span>Coupon Discount ({appliedCoupon.code})</span>
                  <span>-{appliedCoupon.discountAmount.toLocaleString()} ETB</span>
                </div>
              )}
              <div className="flex justify-between border-t border-white/10 pt-3 text-base font-black text-white">
                <span>Total Amount</span>
                <span className="text-ethio-accent">{totalAmount.toLocaleString()} ETB</span>
              </div>
            </div>

            <div className="glass-card p-4 rounded-xl border border-white/5 text-[11px] text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Escrow Protected • Funds released to merchant only upon confirmed delivery</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
