'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { CheckCircle2, Clock, Truck, MapPin, PackageCheck, ShieldCheck, PhoneCall, Download } from 'lucide-react';

export default function OrderDetailsPage() {
  const params = useParams();
  const orderId = (params?.id as string) || 'eg-ord-883921';

  const order = {
    id: orderId,
    orderNumber: 'EG-ORD-883921',
    createdAt: 'July 31, 2026 at 12:45 AM',
    status: 'CONFIRMED',
    paymentMethod: 'TELEBIRR',
    paymentRef: 'TB-TX-88492019482',
    storeName: 'Merkato Cultural Fashion Hub',
    totalAmount: 9000,
    subtotal: 8850,
    shippingFee: 150,
    recipientName: 'Abebe Bikila',
    phoneNumber: '+251911234567',
    address: 'Bole Sub-City, Woreda 03, Behind Friendship Center, Addis Ababa',
    items: [
      {
        id: '1',
        name: 'Handcrafted Habesha Kemis Cultural Dress',
        variant: 'White / Gold Embroidery (XL)',
        quantity: 1,
        unitPrice: 6200,
      },
      {
        id: '2',
        name: 'Yirgacheffe Single-Origin Coffee Beans (500g)',
        variant: 'Whole Bean Grade 1',
        quantity: 2,
        unitPrice: 1450,
      },
    ],
  };

  const timeline = [
    { title: 'Order Placed', time: '12:45 AM', done: true, current: false },
    { title: 'Telebirr Payment Verified', time: '12:46 AM', done: true, current: false },
    { title: 'Merchant Preparing Package', time: 'In Progress', done: false, current: true },
    { title: 'Courier Dispatched (Addis Express)', time: 'Pending', done: false, current: false },
    { title: 'Door Delivery Completed', time: 'Pending', done: false, current: false },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-black text-white">{order.orderNumber}</h1>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
              Payment Confirmed
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">Placed on {order.createdAt} • Transaction Ref: {order.paymentRef}</p>
        </div>

        <button
          onClick={() => window.print()}
          className="px-4 py-2 rounded-xl glass-card hover:border-ethio-accent text-slate-200 text-xs font-bold flex items-center gap-2 border border-white/10"
        >
          <Download className="w-4 h-4 text-ethio-accent" />
          <span>Download ETB Invoice</span>
        </button>
      </div>

      {/* Live Order Timeline */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-6">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Truck className="w-5 h-5 text-ethio-accent" />
          <span>Live Order Fulfillment Timeline</span>
        </h2>

        <div className="relative border-l-2 border-slate-700/60 ml-4 space-y-6 pl-6">
          {timeline.map((step, idx) => (
            <div key={idx} className="relative">
              <span
                className={`absolute -left-[31px] top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  step.done
                    ? 'bg-emerald-500 text-white'
                    : step.current
                    ? 'bg-amber-400 text-slate-900 animate-pulse'
                    : 'bg-slate-800 text-slate-500 border border-slate-700'
                }`}
              >
                {step.done ? '✓' : idx + 1}
              </span>
              <div>
                <h3 className={`text-sm font-bold ${step.done || step.current ? 'text-white' : 'text-slate-500'}`}>
                  {step.title}
                </h3>
                <span className="text-[11px] text-slate-400">{step.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Left: Items Summary */}
        <div className="md:col-span-7 glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
          <h3 className="font-bold text-white text-sm border-b border-white/10 pb-3">Purchased Items</h3>
          
          <div className="divide-y divide-white/5 space-y-3">
            {order.items.map((item) => (
              <div key={item.id} className="pt-3 flex items-start justify-between text-xs">
                <div>
                  <h4 className="font-bold text-white">{item.name}</h4>
                  <p className="text-slate-400 text-[11px]">{item.variant} • Qty: {item.quantity}</p>
                </div>
                <span className="font-bold text-ethio-accent">
                  {(item.unitPrice * item.quantity).toLocaleString()} ETB
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-3 space-y-1.5 text-xs text-slate-300">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{order.subtotal.toLocaleString()} ETB</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee (Door Dispatch)</span>
              <span>{order.shippingFee} ETB</span>
            </div>
            <div className="flex justify-between font-black text-sm text-white pt-2 border-t border-white/10">
              <span>Total Paid ({order.paymentMethod})</span>
              <span className="text-ethio-accent">{order.totalAmount.toLocaleString()} ETB</span>
            </div>
          </div>
        </div>

        {/* Right: Address & Support */}
        <div className="md:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-3 text-xs">
            <h3 className="font-bold text-white text-sm border-b border-white/10 pb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>Delivery Address</span>
            </h3>
            <div>
              <span className="text-slate-400 block font-semibold">Recipient</span>
              <span className="text-white font-bold">{order.recipientName} ({order.phoneNumber})</span>
            </div>
            <div>
              <span className="text-slate-400 block font-semibold">Address Landmark</span>
              <span className="text-slate-200">{order.address}</span>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-3 text-xs">
            <div className="flex items-center gap-2 text-ethio-accent font-bold">
              <PhoneCall className="w-4 h-4" />
              <span>Ethio Gebeya Customer Support</span>
            </div>
            <p className="text-slate-400 text-[11px]">Questions about your order delivery? Call our Addis Ababa support center at <strong>8829</strong> (Toll Free).</p>
          </div>
        </div>

      </div>
    </div>
  );
}
