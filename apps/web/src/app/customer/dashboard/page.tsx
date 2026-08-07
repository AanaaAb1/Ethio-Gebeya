'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Package, ShoppingBag } from 'lucide-react';
import { api, Order } from '@/lib/api';
import { useCommerce } from '@/context/CommerceContext';
import { formatDate, formatMoney } from '@/lib/format';

export default function CustomerDashboardPage() {
  const { user, loadingSession } = useCommerce(); const [orders, setOrders] = useState<Order[]>([]); const [error, setError] = useState(''); const [loading, setLoading] = useState(true);
  useEffect(() => { if (loadingSession) return; if (!user) { setLoading(false); return; } api.myOrders().then(setOrders).catch((e)=>setError(e.message)).finally(()=>setLoading(false)); }, [loadingSession,user]);
  if (loadingSession || loading) return <div className="max-w-6xl mx-auto p-12 text-slate-400">Loading your account...</div>;
  if (!user) return <div className="max-w-xl mx-auto p-12 text-center"><h1 className="text-2xl text-white font-bold">Sign in to view your orders</h1><Link href="/login?next=/customer/dashboard" className="inline-block mt-4 text-ethio-accent">Sign in</Link></div>;
  return <div className="max-w-6xl mx-auto px-4 py-10 space-y-8"><div className="flex justify-between items-center border-b border-white/10 pb-6"><div><h1 className="text-2xl font-black text-white">Welcome, {user.fullName}</h1><p className="text-sm text-slate-400">Your live order history and payment status.</p></div><Link href="/" className="text-xs text-ethio-accent flex gap-2"><ShoppingBag className="w-4 h-4"/>Continue shopping</Link></div>
    <h2 className="text-xl text-white font-bold flex gap-2"><Package className="text-ethio-accent"/>My orders</h2>{error && <div className="text-red-400">{error}</div>}{!orders.length ? <div className="glass-panel p-8 rounded-2xl text-slate-400">No orders yet.</div> : <div className="space-y-4">{orders.map((order)=><div key={order.id} className="glass-panel p-5 rounded-2xl flex flex-col sm:flex-row justify-between gap-4"><div><p className="text-white font-bold">{order.orderNumber}</p><p className="text-xs text-slate-400">{formatDate(order.createdAt)} · {order.items.length} item(s) · {order.store.name}</p><span className="inline-block mt-2 px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">{order.status.replaceAll('_',' ')}</span></div><div className="sm:text-right"><p className="text-ethio-accent font-black">{formatMoney(order.totalAmount)}</p><Link href={`/orders/${order.id}`} className="text-xs text-white underline">View & track</Link></div></div>)}</div>}
  </div>;
}
