'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertCircle, CheckCircle, Loader2, Package, Plus, ShieldCheck, Store, Truck } from 'lucide-react';
import { SellerDashboard, api } from '@/lib/api';
import { useCommerce } from '@/context/CommerceContext';
import { formatMoney } from '@/lib/format';

export default function SellerDashboardPage() {
  const { user, loadingSession } = useCommerce();
  const router = useRouter();
  const [dashboard, setDashboard] = useState<SellerDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadDashboard = useCallback(async () => {
    setDashboard(await api.sellerDashboard());
  }, []);

  useEffect(() => {
    if (loadingSession) return;
    if (!user) {
      router.replace('/login?next=/seller/dashboard');
      return;
    }
    if (user.role !== 'SELLER') {
      router.replace('/');
      return;
    }

    let active = true;
    api.sellerDashboard()
      .then((result) => {
        if (active) setDashboard(result);
      })
      .catch((requestError: Error) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [loadingSession, router, user]);

  async function updateStock(productId: string, stock: number) {
    setError('');
    setNotice('');
    try {
      await api.updateSellerStock(productId, stock);
      await loadDashboard();
      setNotice('Inventory updated.');
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not update inventory.');
    }
  }

  async function updateOrder(orderId: string, status: 'PROCESSING' | 'SHIPPED') {
    setError('');
    setNotice('');
    try {
      await api.updateSellerOrderStatus(orderId, status);
      await loadDashboard();
      setNotice(`Order updated to ${status.toLowerCase()}.`);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not update order.');
    }
  }

  if (loadingSession || loading || !user || user.role !== 'SELLER') {
    return <main className="flex min-h-screen items-center justify-center text-slate-300"><Loader2 className="mr-2 h-5 w-5 animate-spin" />Loading seller dashboard...</main>;
  }

  if (!dashboard) {
    return <main className="mx-auto max-w-2xl p-10 text-center text-slate-300">{error || 'No seller store is associated with this account.'}</main>;
  }

  const activeStore = dashboard.storeStatus === 'ACTIVE';

  return (
    <main className="min-h-screen bg-ethio-dark px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-400"><Store className="h-4 w-4" />Seller workspace</p>
            <h1 className="mt-2 text-2xl font-extrabold text-white">{dashboard.store.name}</h1>
            <p className="mt-1 text-sm text-slate-400">{user.email}{dashboard.store.tinNumber ? ` · TIN ${dashboard.store.tinNumber}` : ''}</p>
            <span className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-bold ${activeStore ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-200'}`}>
              {activeStore ? <ShieldCheck className="mr-1 h-4 w-4" /> : <AlertCircle className="mr-1 h-4 w-4" />}
              {dashboard.storeStatus.replaceAll('_', ' ')}
            </span>
          </div>
          {activeStore && <Link href="/seller/new-product" className="inline-flex items-center justify-center gap-2 rounded-xl bg-ethio-accent px-4 py-3 text-sm font-bold text-ethio-dark"><Plus className="h-4 w-4" />Add product</Link>}
        </header>

        {error && <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200"><AlertCircle className="mr-2 inline h-4 w-4" />{error}</div>}
        {notice && <div role="status" className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-200"><CheckCircle className="mr-2 inline h-4 w-4" />{notice}</div>}
        {!activeStore && <p className="rounded-xl border border-amber-400/20 bg-amber-400/10 p-4 text-sm text-amber-100">Your store must be verified by an administrator before you can list products or fulfill orders.</p>}

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Delivered sales', formatMoney(dashboard.metrics.totalRevenueETB)],
            ['Completed orders', dashboard.metrics.completedOrders],
            ['Orders to fulfill', dashboard.metrics.pendingOrders],
            ['Active listings', dashboard.metrics.activeListingsCount],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
              <p className="mt-2 text-2xl font-bold text-white">{value}</p>
            </div>
          ))}
        </section>

        <section className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
          <div className="border-b border-white/10 p-6"><h2 className="flex items-center gap-2 text-lg font-bold"><Package className="h-5 w-5 text-ethio-accent" />Inventory</h2></div>
          {dashboard.store.products.length === 0 ? <p className="p-6 text-sm text-slate-400">No products in this store yet.</p> : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead className="bg-slate-900/70 text-xs uppercase text-slate-400"><tr><th className="p-4">Product</th><th className="p-4">SKU</th><th className="p-4">Price</th><th className="p-4">Stock</th><th className="p-4">Status</th></tr></thead>
                <tbody className="divide-y divide-white/10">
                  {dashboard.store.products.map((product) => {
                    const variant = product.variants[0];
                    return <tr key={product.id}>
                      <td className="p-4 font-semibold text-white">{product.name}</td>
                      <td className="p-4 font-mono text-xs text-slate-400">{variant?.sku || '—'}</td>
                      <td className="p-4 text-ethio-accent">{formatMoney(variant?.price ?? product.basePrice)}</td>
                      <td className="p-4">
                        {variant && activeStore ? <StockEditor initialStock={variant.stock} onSave={(stock) => updateStock(product.id, stock)} /> : variant?.stock ?? 0}
                      </td>
                      <td className="p-4 text-xs">{product.status.replaceAll('_', ' ')}</td>
                    </tr>;
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-bold"><Truck className="h-5 w-5 text-ethio-accent" />Recent orders</h2>
          {dashboard.recentOrders.length === 0 ? <p className="rounded-xl border border-white/10 p-6 text-sm text-slate-400">No orders yet.</p> : dashboard.recentOrders.map((order) => (
            <article key={order.id} className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-bold text-white">{order.orderNumber} <span className="ml-2 text-xs font-normal text-slate-400">{order.status}</span></p>
                <p className="mt-1 text-sm text-slate-300">{order.buyer.fullName} · {order.items.map((item) => `${item.quantity} × ${item.product.name}`).join(', ')}</p>
                <p className="mt-1 text-xs text-slate-400">{formatMoney(order.totalAmount)}</p>
              </div>
              {activeStore && order.status !== 'DELIVERED' && order.status !== 'CANCELLED' && (
                <div className="flex gap-2">
                  {order.status === 'CONFIRMED' && <button onClick={() => updateOrder(order.id, 'PROCESSING')} className="rounded-lg border border-white/15 px-3 py-2 text-xs hover:bg-white/10">Start processing</button>}
                  {order.status === 'PROCESSING' && <button onClick={() => updateOrder(order.id, 'SHIPPED')} className="rounded-lg bg-ethio-accent px-3 py-2 text-xs font-bold text-ethio-dark">Mark shipped</button>}
                </div>
              )}
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

function StockEditor({ initialStock, onSave }: { initialStock: number; onSave: (stock: number) => Promise<void> }) {
  const [stock, setStock] = useState(String(initialStock));
  const [saving, setSaving] = useState(false);
  useEffect(() => setStock(String(initialStock)), [initialStock]);
  return <form onSubmit={async (event) => {
    event.preventDefault();
    const nextStock = Number(stock);
    if (!Number.isInteger(nextStock) || nextStock < 0) return;
    setSaving(true);
    try {
      await onSave(nextStock);
    } finally {
      setSaving(false);
    }
  }} className="flex items-center gap-2">
    <input aria-label="Product stock" type="number" min="0" step="1" value={stock} onChange={(event) => setStock(event.target.value)} className="w-20 rounded-lg border border-white/10 bg-slate-900 px-2 py-1 text-white" />
    <button disabled={saving} className="rounded-lg border border-white/15 px-2 py-1 text-xs disabled:opacity-50">{saving ? 'Saving' : 'Save'}</button>
  </form>;
}
