'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertCircle, CheckCircle, Loader2, MapPin, Package, Phone, Truck } from 'lucide-react';
import { LogisticsMetrics, LogisticsShipment, api } from '@/lib/api';
import { useCommerce } from '@/context/CommerceContext';
import { formatMoney } from '@/lib/format';

export default function LogisticsDashboardPage() {
  const { user, loadingSession } = useCommerce();
  const router = useRouter();
  const [shipments, setShipments] = useState<LogisticsShipment[]>([]);
  const [metrics, setMetrics] = useState<LogisticsMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadData = useCallback(async () => {
    const [nextShipments, nextMetrics] = await Promise.all([
      api.logisticsShipments(),
      api.logisticsMetrics(),
    ]);
    setShipments(nextShipments);
    setMetrics(nextMetrics);
  }, []);

  useEffect(() => {
    if (loadingSession) return;
    if (!user) {
      router.replace('/login?next=/logistics/dashboard');
      return;
    }
    if (!['LOGISTICS', 'ADMIN', 'SUPER_ADMIN'].includes(user.role)) {
      router.replace('/');
      return;
    }

    let active = true;
    Promise.all([api.logisticsShipments(), api.logisticsMetrics()])
      .then(([nextShipments, nextMetrics]) => {
        if (!active) return;
        setShipments(nextShipments);
        setMetrics(nextMetrics);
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

  async function changeStatus(orderId: string, status: 'SHIPPED' | 'DELIVERED') {
    setError('');
    setNotice('');
    try {
      await api.updateShipmentStatus(orderId, status);
      await loadData();
      setNotice(`Shipment updated to ${status.toLowerCase()}.`);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not update shipment.');
    }
  }

  if (loadingSession || loading || !user || !['LOGISTICS', 'ADMIN', 'SUPER_ADMIN'].includes(user.role)) {
    return <main className="flex min-h-screen items-center justify-center text-slate-300"><Loader2 className="mr-2 h-5 w-5 animate-spin" />Loading logistics dashboard...</main>;
  }

  return (
    <main className="min-h-screen bg-ethio-dark px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-400"><Truck className="h-4 w-4" />Fleet operations</p>
            <h1 className="mt-2 text-2xl font-extrabold text-white">Logistics & dispatch</h1>
            <p className="mt-1 text-sm text-slate-400">Live shipments and delivery addresses from marketplace orders.</p>
          </div>
          <Link href="/" className="rounded-xl border border-white/10 px-4 py-2 text-center text-sm hover:bg-white/5">Marketplace home</Link>
        </header>

        {error && <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200"><AlertCircle className="mr-2 inline h-4 w-4" />{error}</div>}
        {notice && <div role="status" className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-200"><CheckCircle className="mr-2 inline h-4 w-4" />{notice}</div>}

        {metrics && (
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Awaiting dispatch', metrics.pendingCount],
              ['In transit', metrics.inTransitCount],
              ['Delivered', metrics.deliveredCount],
              ['Delivery success', metrics.successRate],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
                <p className="mt-2 text-2xl font-bold text-white">{value}</p>
              </div>
            ))}
          </section>
        )}

        <section className="space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-bold"><Package className="h-5 w-5 text-ethio-accent" />Active shipment queue</h2>
          {shipments.length === 0 ? <p className="rounded-xl border border-white/10 p-6 text-sm text-slate-400">No active shipments.</p> : shipments.map((shipment) => (
            <article key={shipment.id} className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-bold text-white">{shipment.orderNumber}</h3>
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">{shipment.status.replaceAll('_', ' ')}</span>
                  <span className="text-xs text-slate-400">{shipment.deliveryType.replaceAll('_', ' ').toLowerCase()}</span>
                </div>
                <p className="text-sm text-slate-300">{shipment.buyer.fullName} · {formatMoney(shipment.totalAmount)}</p>
                {shipment.buyer.phoneNumber && <p className="flex items-center gap-2 text-xs text-slate-400"><Phone className="h-3.5 w-3.5" />{shipment.buyer.phoneNumber}</p>}
                <div className="rounded-xl border border-white/5 bg-slate-900/50 p-3 text-xs">
                  <p className="flex items-center gap-2 font-semibold text-ethio-accent"><MapPin className="h-4 w-4" />{shipment.address.region}, {shipment.address.subCity}{shipment.address.woreda ? `, ${shipment.address.woreda}` : ''}</p>
                  <p className="mt-1 pl-6 text-slate-400">{shipment.address.landmark}</p>
                </div>
                <p className="text-xs text-slate-400">{shipment.items.map((item) => `${item.quantity} × ${item.product.name}`).join(', ')}</p>
              </div>
              <div className="flex gap-2">
                {(shipment.status === 'CONFIRMED' || shipment.status === 'PROCESSING') && (
                  <button onClick={() => changeStatus(shipment.id, 'SHIPPED')} className="rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold hover:bg-white/10">Mark shipped</button>
                )}
                {shipment.status === 'SHIPPED' && (
                  <button onClick={() => changeStatus(shipment.id, 'DELIVERED')} className="rounded-xl bg-ethio-accent px-4 py-3 text-sm font-bold text-ethio-dark">Mark delivered</button>
                )}
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
