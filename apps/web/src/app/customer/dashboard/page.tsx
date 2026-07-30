'use client';

import React, { useState } from 'react';
import { 
  User, Package, Heart, MapPin, Settings, Star, 
  Truck, ArrowRight, CheckCircle2, ShoppingBag, Clock
} from 'lucide-react';
import Link from 'next/link';

const INITIAL_ORDERS = [
  {
    id: 'eg-ord-883921',
    orderNumber: 'EG-ORD-883921',
    date: '2026-07-31',
    status: 'IN_TRANSIT',
    total: 9000,
    itemsCount: 3,
  },
  {
    id: 'eg-ord-551122',
    orderNumber: 'EG-ORD-551122',
    date: '2026-06-15',
    status: 'DELIVERED',
    total: 3450,
    itemsCount: 1,
  },
];

const INITIAL_WISHLIST = [
  {
    id: 'w1',
    productId: 'prod-101',
    name: 'Authentic Handcrafted Habesha Kemis',
    storeName: 'Merkato Cultural Fashion Hub',
    price: 6200,
    image: '👗',
    inStock: true,
  },
  {
    id: 'w2',
    productId: 'prod-102',
    name: 'Yirgacheffe Single-Origin Coffee Beans (500g)',
    storeName: 'Yirgacheffe Coffee Exporters',
    price: 1450,
    image: '☕',
    inStock: true,
  },
];

export default function CustomerDashboardPage() {
  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'addresses' | 'settings'>('orders');

  return (
    <div className="min-h-screen bg-ethio-dark text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-ethio-accent/20 border-2 border-ethio-accent flex items-center justify-center">
              <span className="text-2xl font-black text-ethio-accent">AB</span>
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white">Welcome back, Abebe!</h1>
              <p className="text-sm text-slate-400">Manage your orders, saved items, and address book</p>
            </div>
          </div>
          <Link
            href="/"
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl flex items-center gap-2 transition"
          >
            <ShoppingBag className="w-4 h-4" /> Continue Shopping
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1 space-y-2">
            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 font-semibold text-sm transition ${
                activeTab === 'orders'
                  ? 'bg-ethio-accent/20 text-ethio-accent border border-ethio-accent/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Package className="w-5 h-5" /> My Orders
            </button>
            <button
              onClick={() => setActiveTab('wishlist')}
              className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 font-semibold text-sm transition ${
                activeTab === 'wishlist'
                  ? 'bg-ethio-accent/20 text-ethio-accent border border-ethio-accent/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Heart className="w-5 h-5" /> Saved Wishlist
            </button>
            <button
              onClick={() => setActiveTab('addresses')}
              className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 font-semibold text-sm transition ${
                activeTab === 'addresses'
                  ? 'bg-ethio-accent/20 text-ethio-accent border border-ethio-accent/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <MapPin className="w-5 h-5" /> Address Book
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 font-semibold text-sm transition ${
                activeTab === 'settings'
                  ? 'bg-ethio-accent/20 text-ethio-accent border border-ethio-accent/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Settings className="w-5 h-5" /> Account Settings
            </button>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            
            {/* My Orders */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Package className="w-6 h-6 text-ethio-accent" /> Recent Orders
                </h2>
                
                <div className="space-y-4">
                  {INITIAL_ORDERS.map((order) => (
                    <div key={order.id} className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-white/20 transition">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white">{order.orderNumber}</span>
                            {order.status === 'IN_TRANSIT' && (
                              <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-400 text-[10px] font-bold border border-amber-500/30 flex items-center gap-1">
                                <Truck className="w-3 h-3" /> On the way
                              </span>
                            )}
                            {order.status === 'DELIVERED' && (
                              <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30 flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" /> Delivered
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-400">Placed on {order.date} • {order.itemsCount} Items</p>
                        </div>
                        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                          <span className="font-black text-ethio-accent">{order.total.toLocaleString()} ETB</span>
                          <Link
                            href={`/orders/${order.id}`}
                            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-lg transition"
                          >
                            Track Order
                          </Link>
                        </div>
                      </div>
                      
                      {/* Review CTA for Delivered Orders */}
                      {order.status === 'DELIVERED' && (
                        <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
                          <span className="text-xs text-slate-400">How was your purchase? Let the community know!</span>
                          <button className="px-3 py-1.5 flex items-center gap-1.5 text-xs font-bold text-ethio-gold bg-amber-500/10 hover:bg-amber-500/20 rounded-lg border border-amber-500/30 transition">
                            <Star className="w-3.5 h-3.5 fill-ethio-gold" /> Write a Review
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* My Wishlist */}
            {activeTab === 'wishlist' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Heart className="w-6 h-6 text-ethio-accent" /> Saved Wishlist
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {INITIAL_WISHLIST.map((item) => (
                    <div key={item.id} className="glass-panel p-5 rounded-2xl border border-white/10 flex flex-col justify-between h-full">
                      <div className="flex gap-4">
                        <div className="w-20 h-20 rounded-xl bg-slate-800 flex items-center justify-center text-4xl shrink-0">
                          {item.image}
                        </div>
                        <div>
                          <h3 className="font-bold text-white text-sm line-clamp-2">{item.name}</h3>
                          <p className="text-[11px] text-slate-400 mt-1">{item.storeName}</p>
                          <div className="mt-2 font-black text-ethio-accent">
                            {item.price.toLocaleString()} ETB
                          </div>
                        </div>
                      </div>
                      <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                        <button className="text-xs text-red-400 hover:text-red-300 font-semibold transition">
                          Remove
                        </button>
                        <button className="px-4 py-2 bg-ethio-accent hover:bg-emerald-600 text-ethio-dark font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2">
                          <ShoppingBag className="w-4 h-4" /> Move to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Address Book */}
            {activeTab === 'addresses' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <MapPin className="w-6 h-6 text-ethio-accent" /> Delivery Address Book
                  </h2>
                  <button className="px-4 py-2 bg-ethio-accent/20 text-ethio-accent font-bold text-xs rounded-xl border border-ethio-accent/30 hover:bg-ethio-accent/30 transition">
                    + Add New Address
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="glass-panel p-5 rounded-2xl border border-emerald-500/40 relative">
                    <span className="absolute top-4 right-4 bg-emerald-500/20 text-emerald-400 text-[10px] px-2 py-0.5 rounded-md border border-emerald-500/30 font-bold uppercase">
                      Default
                    </span>
                    <h3 className="font-bold text-white mb-1">Abebe Bikila</h3>
                    <p className="text-xs text-slate-400 mb-4">+251 911 234 567</p>
                    <div className="space-y-1 text-sm text-slate-300 bg-slate-900/50 p-3 rounded-xl border border-white/5">
                      <p className="font-semibold text-white">Bole Sub-City, Woreda 03</p>
                      <p>Behind Friendship City Center, House No. 402</p>
                      <p>Addis Ababa, Ethiopia</p>
                    </div>
                    <div className="mt-4 flex gap-3">
                      <button className="text-xs font-semibold text-ethio-accent hover:underline">Edit</button>
                      <button className="text-xs font-semibold text-red-400 hover:underline">Delete</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Settings */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Settings className="w-6 h-6 text-ethio-accent" /> Account Settings
                </h2>
                
                <div className="glass-panel p-6 rounded-2xl border border-white/10 max-w-xl space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      defaultValue="Abebe Bikila"
                      className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ethio-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Email Address</label>
                    <input 
                      type="email" 
                      defaultValue="abebe@example.et"
                      className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ethio-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Phone Number</label>
                    <input 
                      type="text" 
                      defaultValue="+251911234567"
                      className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ethio-accent font-mono"
                    />
                  </div>
                  <div className="pt-2">
                    <button className="px-6 py-2.5 bg-ethio-accent hover:bg-emerald-600 text-ethio-dark font-bold text-xs rounded-xl shadow-lg transition">
                      Save Profile Changes
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
