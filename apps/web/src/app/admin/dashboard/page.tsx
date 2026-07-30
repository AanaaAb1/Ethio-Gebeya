'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  Store,
  Tag,
  DollarSign,
  TrendingUp,
  Users,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  Search,
  Filter,
  BarChart3,
  Building,
  RefreshCw,
  Percent,
} from 'lucide-react';

const INITIAL_STORES = [
  {
    id: 's1',
    name: 'Merkato Cultural Fashion',
    slug: 'merkato-fashion',
    ownerName: 'Abebe Tadesse',
    ownerEmail: 'abebe@merkato.et',
    tinNumber: 'TIN-0098412-ET',
    status: 'ACTIVE',
    productsCount: 42,
    ordersCount: 184,
    rating: 4.9,
    joinedDate: '2026-06-12',
  },
  {
    id: 's2',
    name: 'Yirgacheffe Coffee Exporters',
    slug: 'yirgacheffe-coffee',
    ownerName: 'Tigist Haile',
    ownerEmail: 'tigist@coffee.et',
    tinNumber: 'TIN-0077123-ET',
    status: 'ACTIVE',
    productsCount: 18,
    ordersCount: 92,
    rating: 5.0,
    joinedDate: '2026-06-20',
  },
  {
    id: 's3',
    name: 'Bole Tech Hub & Electronics',
    slug: 'bole-tech',
    ownerName: 'Dawit Solomon',
    ownerEmail: 'dawit@boletech.et',
    tinNumber: 'TIN-0044599-ET',
    status: 'PENDING_VERIFICATION',
    productsCount: 12,
    ordersCount: 0,
    rating: 0.0,
    joinedDate: '2026-07-28',
  },
  {
    id: 's4',
    name: 'Habesha Leather & Craftware',
    slug: 'habesha-leather',
    ownerName: 'Makeda Bekele',
    ownerEmail: 'makeda@leather.et',
    tinNumber: 'TIN-0033100-ET',
    status: 'SUSPENDED',
    productsCount: 25,
    ordersCount: 31,
    rating: 3.8,
    joinedDate: '2026-05-10',
  },
];

const INITIAL_COUPONS = [
  {
    id: 'c1',
    code: 'ETHIO2026',
    discount: '15% OFF',
    minOrder: '500 ETB',
    usage: '48 / 200',
    validUntil: '2026-12-31',
    status: 'ACTIVE',
  },
  {
    id: 'c2',
    code: 'TELEBIRR100',
    discount: '100 ETB Flat',
    minOrder: '800 ETB',
    usage: '120 / 500',
    validUntil: '2026-09-30',
    status: 'ACTIVE',
  },
  {
    id: 'c3',
    code: 'WELCOME50',
    discount: '50 ETB Flat',
    minOrder: '300 ETB',
    usage: '300 / 300',
    validUntil: '2026-07-15',
    status: 'EXPIRED',
  },
];

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<'stores' | 'coupons' | 'payouts' | 'analytics'>('stores');
  const [stores, setStores] = useState(INITIAL_STORES);
  const [coupons, setCoupons] = useState(INITIAL_COUPONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponDiscount, setNewCouponDiscount] = useState('');

  const handleStatusChange = (storeId: string, newStatus: string) => {
    setStores((prev) =>
      prev.map((s) => (s.id === storeId ? { ...s, status: newStatus } : s))
    );
  };

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode || !newCouponDiscount) return;
    const newCoupon = {
      id: `c${Date.now()}`,
      code: newCouponCode.toUpperCase(),
      discount: newCouponDiscount,
      minOrder: '400 ETB',
      usage: '0 / 100',
      validUntil: '2026-12-31',
      status: 'ACTIVE',
    };
    setCoupons([newCoupon, ...coupons]);
    setNewCouponCode('');
    setNewCouponDiscount('');
    setShowCouponModal(false);
  };

  const filteredStores = stores.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.tinNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-ethio-dark text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-8 h-8 text-ethio-accent" />
              <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-ethio-accent bg-clip-text text-transparent">
                Super Admin Governance Portal
              </h1>
            </div>
            <p className="text-slate-400 text-sm mt-1">
              Ethio Gebeya Platform Management — Merchant Approvals, Revenue Ledger & Promotion Control
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              System Healthy
            </span>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="glass-card p-6 rounded-2xl border border-white/10 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Platform GMV
              </span>
              <DollarSign className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="text-3xl font-black text-white mt-2">4,850,000 ETB</div>
            <div className="text-xs text-emerald-400 flex items-center gap-1 mt-2">
              <TrendingUp className="w-3.5 h-3.5" /> +24% from last month
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/10 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Platform Commission (5%)
              </span>
              <Percent className="w-5 h-5 text-ethio-gold" />
            </div>
            <div className="text-3xl font-black text-ethio-gold mt-2">242,500 ETB</div>
            <div className="text-xs text-slate-400 mt-2">Net platform service earnings</div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/10 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Active Merchants
              </span>
              <Store className="w-5 h-5 text-sky-400" />
            </div>
            <div className="text-3xl font-black text-white mt-2">128 Stores</div>
            <div className="text-xs text-amber-400 flex items-center gap-1 mt-2">
              <AlertCircle className="w-3.5 h-3.5" /> 3 Stores pending KYC verification
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/10 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Total Buyers
              </span>
              <Users className="w-5 h-5 text-purple-400" />
            </div>
            <div className="text-3xl font-black text-white mt-2">18,420</div>
            <div className="text-xs text-slate-400 mt-2">Across Addis Ababa & regions</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center border-b border-white/10 space-x-8">
          <button
            onClick={() => setActiveTab('stores')}
            className={`pb-4 text-sm font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'stores'
                ? 'border-ethio-accent text-ethio-accent'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Store className="w-4 h-4" /> Merchant KYC & Stores
          </button>
          <button
            onClick={() => setActiveTab('coupons')}
            className={`pb-4 text-sm font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'coupons'
                ? 'border-ethio-accent text-ethio-accent'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Tag className="w-4 h-4" /> Promotional Coupons
          </button>
          <button
            onClick={() => setActiveTab('payouts')}
            className={`pb-4 text-sm font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'payouts'
                ? 'border-ethio-accent text-ethio-accent'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <DollarSign className="w-4 h-4" /> Merchant Payout Ledger
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`pb-4 text-sm font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'analytics'
                ? 'border-ethio-accent text-ethio-accent'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <BarChart3 className="w-4 h-4" /> System Analytics
          </button>
        </div>

        {/* Tab Content: Stores */}
        {activeTab === 'stores' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search store, owner, or TIN..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-900/80 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-ethio-accent"
                />
              </div>
            </div>

            <div className="glass-card border border-white/10 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-300">
                  <thead className="bg-slate-900/80 text-xs uppercase text-slate-400 border-b border-white/10">
                    <tr>
                      <th className="py-4 px-6">Store Info</th>
                      <th className="py-4 px-6">Merchant Owner</th>
                      <th className="py-4 px-6">Ethiopian TIN</th>
                      <th className="py-4 px-6">Products & Orders</th>
                      <th className="py-4 px-6">KYC Status</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {filteredStores.map((store) => (
                      <tr key={store.id} className="hover:bg-slate-900/40 transition">
                        <td className="py-4 px-6">
                          <div className="font-bold text-white">{store.name}</div>
                          <div className="text-xs text-slate-400">/{store.slug}</div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="text-slate-200 font-medium">{store.ownerName}</div>
                          <div className="text-xs text-slate-400">{store.ownerEmail}</div>
                        </td>
                        <td className="py-4 px-6 font-mono text-xs text-ethio-gold">
                          {store.tinNumber}
                        </td>
                        <td className="py-4 px-6 text-xs text-slate-300">
                          <div>{store.productsCount} Products</div>
                          <div className="text-slate-400">{store.ordersCount} Orders</div>
                        </td>
                        <td className="py-4 px-6">
                          {store.status === 'ACTIVE' && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              <CheckCircle className="w-3.5 h-3.5" /> Approved / Active
                            </span>
                          )}
                          {store.status === 'PENDING_VERIFICATION' && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                              <AlertCircle className="w-3.5 h-3.5" /> Pending Verification
                            </span>
                          )}
                          {store.status === 'SUSPENDED' && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/20">
                              <XCircle className="w-3.5 h-3.5" /> Suspended
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-6 text-right space-x-2">
                          {store.status !== 'ACTIVE' && (
                            <button
                              onClick={() => handleStatusChange(store.id, 'ACTIVE')}
                              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition"
                            >
                              Approve
                            </button>
                          )}
                          {store.status !== 'SUSPENDED' && (
                            <button
                              onClick={() => handleStatusChange(store.id, 'SUSPENDED')}
                              className="px-3 py-1.5 bg-red-900/60 hover:bg-red-800 text-red-300 border border-red-500/30 text-xs font-semibold rounded-lg transition"
                            >
                              Suspend
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab Content: Coupons */}
        {activeTab === 'coupons' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Promotional Coupon Campaigns</h2>
              <button
                onClick={() => setShowCouponModal(true)}
                className="px-4 py-2 bg-ethio-accent hover:bg-emerald-600 text-ethio-dark font-bold rounded-xl flex items-center gap-2 text-sm transition"
              >
                <Plus className="w-4 h-4" /> Create Coupon Code
              </button>
            </div>

            <div className="glass-card border border-white/10 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-slate-900/80 text-xs uppercase text-slate-400 border-b border-white/10">
                  <tr>
                    <th className="py-4 px-6">Promo Code</th>
                    <th className="py-4 px-6">Discount Value</th>
                    <th className="py-4 px-6">Min Order ETB</th>
                    <th className="py-4 px-6">Usage Count</th>
                    <th className="py-4 px-6">Expiration</th>
                    <th className="py-4 px-6">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {coupons.map((coupon) => (
                    <tr key={coupon.id} className="hover:bg-slate-900/40 transition">
                      <td className="py-4 px-6 font-mono font-bold text-ethio-accent text-base">
                        {coupon.code}
                      </td>
                      <td className="py-4 px-6 font-bold text-white">{coupon.discount}</td>
                      <td className="py-4 px-6 text-slate-300">{coupon.minOrder}</td>
                      <td className="py-4 px-6 text-slate-400 text-xs">{coupon.usage}</td>
                      <td className="py-4 px-6 text-slate-400 text-xs">{coupon.validUntil}</td>
                      <td className="py-4 px-6">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${
                            coupon.status === 'ACTIVE'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : 'bg-slate-800 text-slate-400 border border-slate-700'
                          }`}
                        >
                          {coupon.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab Content: Payouts */}
        {activeTab === 'payouts' && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-white">Merchant Commission & Payout Ledger</h2>
            <div className="glass-card border border-white/10 rounded-2xl p-6 space-y-4">
              <p className="text-xs text-slate-400">
                Ethio Gebeya automatically deducts a standard 5.0% platform commission on fulfilled marketplace orders. Net withdrawable funds are disbursed via Telebirr or CBE Bank Transfer.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                {stores.slice(0, 3).map((s, idx) => {
                  const gross = (idx + 1) * 150000;
                  const commission = gross * 0.05;
                  const net = gross - commission;
                  return (
                    <div key={s.id} className="bg-slate-900/80 border border-white/10 rounded-xl p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-base">{s.name}</span>
                        <span className="text-xs font-mono text-ethio-gold">{s.tinNumber}</span>
                      </div>
                      <div className="space-y-1 text-xs text-slate-400">
                        <div className="flex justify-between">
                          <span>Gross Fulfillment Sales:</span>
                          <span className="text-slate-200 font-semibold">{gross.toLocaleString()} ETB</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Platform Fee (5%):</span>
                          <span className="text-red-400 font-semibold">-{commission.toLocaleString()} ETB</span>
                        </div>
                      </div>
                      <div className="border-t border-white/10 pt-2 flex justify-between items-center text-sm font-bold text-emerald-400">
                        <span>Withdrawable Balance:</span>
                        <span>{net.toLocaleString()} ETB</span>
                      </div>
                      <button className="w-full py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 font-semibold text-xs rounded-lg transition">
                        Disburse Payout (Telebirr)
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Tab Content: Analytics */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-white">Platform System Analytics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card border border-white/10 rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-ethio-accent" /> Regional Orders Distribution
                </h3>
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>Addis Ababa (Bole, Merkato, Kirkos)</span>
                      <span>68% (1,250 orders)</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2">
                      <div className="bg-ethio-accent h-2 rounded-full" style={{ width: '68%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>Oromia Region (Adama, Hawassa)</span>
                      <span>18% (330 orders)</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2">
                      <div className="bg-amber-400 h-2 rounded-full" style={{ width: '18%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>Amhara Region (Bahir Dar, Gondar)</span>
                      <span>14% (260 orders)</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2">
                      <div className="bg-purple-400 h-2 rounded-full" style={{ width: '14%' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-card border border-white/10 rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-sky-400" /> Payment Provider Share
                </h3>
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between items-center bg-slate-900/60 p-3 rounded-xl border border-white/5">
                    <span className="font-bold text-white">Telebirr SuperApp</span>
                    <span className="text-emerald-400 font-bold">58% Share</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-900/60 p-3 rounded-xl border border-white/5">
                    <span className="font-bold text-white">Chapa Gateway (Debit Card / CBE Birr)</span>
                    <span className="text-sky-400 font-bold">27% Share</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-900/60 p-3 rounded-xl border border-white/5">
                    <span className="font-bold text-white">Cash on Delivery (COD)</span>
                    <span className="text-amber-400 font-bold">15% Share</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Coupon Modal */}
      {showCouponModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 max-w-md w-full space-y-4">
            <h3 className="text-lg font-bold text-white">Create Promotional Coupon</h3>
            <form onSubmit={handleAddCoupon} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Coupon Code</label>
                <input
                  type="text"
                  placeholder="e.g. FESTIVAL2026"
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value)}
                  className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-ethio-accent font-mono uppercase"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Discount Amount / Pct</label>
                <input
                  type="text"
                  placeholder="e.g. 20% OFF or 150 ETB"
                  value={newCouponDiscount}
                  onChange={(e) => setNewCouponDiscount(e.target.value)}
                  className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-ethio-accent"
                  required
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCouponModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-ethio-accent hover:bg-emerald-600 text-ethio-dark text-xs font-bold rounded-xl transition"
                >
                  Create Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
