'use client';

import React, { useState } from 'react';
import { ShoppingBag, Search, Store, User, Menu, X, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useCommerce } from '@/context/CommerceContext';

export default function Header() {
  const { user, cartCount, logout } = useCommerce();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dashboardHref = !user
    ? '/login'
    : user.role === 'SELLER'
      ? '/seller/dashboard'
      : user.role === 'LOGISTICS'
        ? '/logistics/dashboard'
        : user.role.includes('ADMIN')
          ? '/admin/dashboard'
          : '/customer/dashboard';

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-white/10">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-ethio-emerald/20 via-ethio-amber/10 to-ethio-emerald/20 px-4 py-1.5 text-xs text-center border-b border-white/5 flex items-center justify-center gap-2">
        <ShieldCheck className="w-3.5 h-3.5 text-ethio-accent" />
        <span>Verified local merchants • Ethiopian delivery tracking</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ethio-emerald via-amber-500 to-ethio-red flex items-center justify-center font-extrabold text-white text-xl shadow-lg shadow-emerald-950/50 border border-white/20">
            EG
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-ethio-accent bg-clip-text text-transparent">
              ETHIO GEBEYA
            </span>
            <span className="text-[10px] block -mt-1 tracking-widest text-emerald-400 font-semibold uppercase">
              ኢትዮ ገበያ
            </span>
          </div>
        </div>

        {/* Global Search Bar */}
        <form action="/" method="get" className="hidden md:flex flex-1 max-w-xl relative">
          <input
            type="text"
            name="search"
            placeholder="Search Ethiopian coffee, Habesha Kemis, electronics, Merkato stores..."
            className="w-full bg-slate-900/80 border border-slate-700/80 rounded-full py-2 pl-4 pr-10 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-ethio-accent focus:ring-1 focus:ring-ethio-accent transition-all"
          />
          <button type="submit" className="absolute right-1.5 top-1.5 p-1.5 bg-ethio-accent hover:bg-emerald-600 rounded-full text-white transition-colors" aria-label="Search products">
            <Search className="w-4 h-4" />
          </button>
        </form>

        {/* Actions & Navigation */}
        <div className="hidden sm:flex items-center gap-4 text-sm font-medium">
          {/* Become Seller CTA */}
          <Link
            href={user?.role === 'SELLER' ? '/seller/dashboard' : '/login'}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-medium text-xs shadow-md transition-all border border-emerald-400/30"
          >
            <Store className="w-4 h-4" />
            <span>{user?.role === 'SELLER' ? 'Seller portal' : 'Seller sign in'}</span>
          </Link>

          {/* Cart Icon */}
          <Link href="/checkout" className="relative p-2 text-slate-300 hover:text-white transition-colors">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold h-5 min-w-5 px-1 rounded-full flex items-center justify-center">{cartCount}</span>}
          </Link>

          {/* User Account */}
          <Link href={dashboardHref} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-white border border-slate-700 text-xs transition-colors">
            <User className="w-4 h-4 text-ethio-accent" />
            <span>{user ? user.fullName.split(' ')[0] : 'Sign In'}</span>
          </Link>
          {user && <button onClick={logout} className="text-xs text-slate-400 hover:text-red-400">Logout</button>}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="sm:hidden p-2 text-slate-300 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {mobileMenuOpen && <nav className="space-y-3 border-t border-white/10 px-4 py-4 text-sm sm:hidden">
        <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block text-slate-200">Marketplace</Link>
        <Link href="/checkout" onClick={() => setMobileMenuOpen(false)} className="block text-slate-200">Cart ({cartCount})</Link>
        <Link href={dashboardHref} onClick={() => setMobileMenuOpen(false)} className="block text-slate-200">{user ? 'My dashboard' : 'Sign in'}</Link>
        {user && <button onClick={() => { logout(); setMobileMenuOpen(false); }} className="text-red-300">Sign out</button>}
      </nav>}
    </header>
  );
}
