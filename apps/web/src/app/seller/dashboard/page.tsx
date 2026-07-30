'use client';

import React, { useState } from 'react';
import { Store, Package, TrendingUp, Plus, CheckCircle, Clock, ShieldCheck, AlertCircle } from 'lucide-react';

export default function SellerDashboardPage() {
  const [storeStatus, setStoreStatus] = useState<'ACTIVE' | 'PENDING'>('ACTIVE');

  const products = [
    {
      id: '1',
      name: 'Yirgacheffe Single-Origin Grade 1 Coffee Beans',
      sku: 'YIRG-500G-01',
      price: 1450,
      stock: 45,
      status: 'ACTIVE',
      sales: 120,
    },
    {
      id: '2',
      name: 'Handcrafted Habesha Kemis (Cultural Dress)',
      sku: 'HAB-DRESS-XL',
      price: 6800,
      stock: 12,
      status: 'ACTIVE',
      sales: 34,
    },
    {
      id: '3',
      name: 'Pure White Magam Teff (25KG Bag)',
      sku: 'TEFF-25KG-W',
      price: 4900,
      stock: 0,
      status: 'OUT_OF_STOCK',
      sales: 89,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Header & Store Status */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 glass-panel p-6 rounded-2xl border border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-ethio-emerald to-amber-500 flex items-center justify-center font-black text-2xl text-white shadow-lg">
            MH
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold text-white">Merkato Cultural Hub</h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
                <ShieldCheck className="w-3.5 h-3.5 text-ethio-accent" />
                Verified Merchant
              </span>
            </div>
            <p className="text-xs text-slate-400">TIN: 0048921567 • Addis Ababa, Kirkos Sub-City, Merkato Market</p>
          </div>
        </div>

        <a
          href="/seller/new-product"
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-ethio-accent to-emerald-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </a>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Total Revenue</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">
            428,500 <span className="text-xs text-ethio-accent font-semibold">ETB</span>
          </div>
          <span className="text-[11px] text-emerald-400 font-semibold">+18.5% this month</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Completed Orders</span>
            <CheckCircle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">243</div>
          <span className="text-[11px] text-slate-400">Telebirr & Chapa Payouts</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Active Listings</span>
            <Package className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">38</div>
          <span className="text-[11px] text-slate-400">Products in Marketplace</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Store Rating</span>
            <Store className="w-4 h-4 text-amber-300" />
          </div>
          <div className="text-2xl font-extrabold text-white">4.9 / 5.0</div>
          <span className="text-[11px] text-amber-400 font-semibold">142 Customer Reviews</span>
        </div>
      </div>

      {/* Inventory & Product Management Table */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">Store Inventory & Listings</h2>
            <p className="text-xs text-slate-400">Manage real-time stock levels, pricing, and statuses</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 uppercase tracking-wider text-[10px] border-b border-white/10">
              <tr>
                <th className="py-3 px-4">Product Name</th>
                <th className="py-3 px-4">SKU</th>
                <th className="py-3 px-4">Price (ETB)</th>
                <th className="py-3 px-4">Stock</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Sales</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {products.map((prod) => (
                <tr key={prod.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4 font-semibold text-white">{prod.name}</td>
                  <td className="py-3 px-4 font-mono text-slate-400">{prod.sku}</td>
                  <td className="py-3 px-4 font-bold text-ethio-accent">{prod.price.toLocaleString()} ETB</td>
                  <td className="py-3 px-4 font-medium">{prod.stock} units</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        prod.status === 'ACTIVE'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-red-500/20 text-red-400 border border-red-500/30'
                      }`}
                    >
                      {prod.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-300">{prod.sales} orders</td>
                  <td className="py-3 px-4 text-right">
                    <button className="text-ethio-accent hover:underline font-semibold">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
