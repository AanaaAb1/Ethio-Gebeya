'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertCircle, Loader2, ShieldCheck, Store, Users } from 'lucide-react';
import { AdminAnalytics, AdminStore, api } from '@/lib/api';
import { useCommerce } from '@/context/CommerceContext';
import { formatMoney } from '@/lib/format';

export default function AdminDashboardPage() {
  const { user, loadingSession } = useCommerce();
  const router = useRouter();
  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null);
  const [stores, setStores] = useState<AdminStore[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (loadingSession) return;
    if (!user) {
      router.replace('/login?next=/admin/dashboard');
      return;
    }
    if (user.role !== 'ADMIN' && user.role !== 'SUPER_ADMIN') {
      router.replace('/');
      return;
    }

    let active = true;
    Promise.all([api.adminAnalytics(), api.adminStores()])
      .then(([nextAnalytics, nextStores]) => {
        if (!active) return;
        setAnalytics(nextAnalytics);
        setStores(nextStores);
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

  if (loadingSession || loading || !user || (user.role !== 'ADMIN' && user.role !== 'SUPER_ADMIN')) {
    return <main className="flex min-h-screen items-center justify-center text-slate-300"><Loader2 className="mr-2 h-5 w-5 animate-spin" />Loading admin dashboard...</main>;
  }

  const metrics = analytics
    ? [
        ['GMV', formatMoney(analytics.gmv)],
        ['Platform commission', formatMoney(analytics.platformCommission)],
        ['Orders', analytics.totalOrders],
        ['Users', analytics.totalUsers],
        ['Active stores', analytics.activeStores],
        ['Pending verification', analytics.pendingStores],
      ]
    : [];

  return (
    <main className="min-h-screen bg-ethio-dark px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-7 w-7 text-ethio-accent" />
              <h1 className="text-3xl font-extrabold">Marketplace administration</h1>
            </div>
            <p className="mt-2 text-sm text-slate-400">Live marketplace activity and seller verification.</p>
          </div>
          <Link href="/admin/sellers" className="rounded-xl bg-ethio-accent px-4 py-3 text-center text-sm font-bold text-ethio-dark">
            Manage seller accounts
          </Link>
        </header>

        {error && <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200"><AlertCircle className="mr-2 inline h-4 w-4" />{error}</div>}

        {analytics && (
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {metrics.map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
                <p className="mt-2 text-2xl font-bold text-white">{value}</p>
              </div>
            ))}
          </section>
        )}

        <section className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
          <div className="flex items-center justify-between border-b border-white/10 p-6">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold"><Store className="h-5 w-5 text-ethio-accent" />Recent stores</h2>
              <p className="mt-1 text-sm text-slate-400">Review seller accounts and their verification state.</p>
            </div>
            <Link href="/admin/sellers" className="text-sm font-semibold text-ethio-accent hover:underline">View all</Link>
          </div>
          {stores.length === 0 ? (
            <p className="p-6 text-sm text-slate-400">No seller stores found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-slate-900/70 text-xs uppercase text-slate-400">
                  <tr><th className="p-4">Store</th><th className="p-4">Seller</th><th className="p-4">Status</th><th className="p-4">Products / orders</th></tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {stores.slice(0, 5).map((store) => (
                    <tr key={store.id}>
                      <td className="p-4 font-semibold text-white">{store.name}</td>
                      <td className="p-4 text-slate-300"><span className="flex items-center gap-2"><Users className="h-4 w-4 text-slate-500" />{store.owner.fullName}</span><span className="text-xs text-slate-500">{store.owner.email}</span></td>
                      <td className="p-4 text-xs">{store.status.replaceAll('_', ' ')}</td>
                      <td className="p-4 text-slate-300">{store._count.products} / {store._count.orders}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
