'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, CheckCircle, Loader2, ShieldCheck, UserPlus } from 'lucide-react';
import { AdminAnalytics, AdminStore, StoreStatus, api } from '@/lib/api';
import { useCommerce } from '@/context/CommerceContext';
import { formatMoney } from '@/lib/format';

const initialForm = {
  fullName: '',
  email: '',
  phoneNumber: '',
  storeName: '',
  storeSlug: '',
  storeDescription: '',
  tinNumber: '',
};

const nextStatus: Record<StoreStatus, StoreStatus> = {
  PENDING_VERIFICATION: 'ACTIVE',
  ACTIVE: 'SUSPENDED',
  SUSPENDED: 'ACTIVE',
  CLOSED: 'PENDING_VERIFICATION',
};

export default function AdminSellersPage() {
  const { user, loadingSession } = useCommerce();
  const router = useRouter();
  const [stores, setStores] = useState<AdminStore[]>([]);
  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null);
  const [form, setForm] = useState(initialForm);
  const [temporaryPassword, setTemporaryPassword] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadData = useCallback(async () => {
    const [nextStores, nextAnalytics] = await Promise.all([
      api.adminStores(),
      api.adminAnalytics(),
    ]);
    setStores(nextStores);
    setAnalytics(nextAnalytics);
  }, []);

  useEffect(() => {
    if (loadingSession) return;
    if (!user) {
      router.replace('/login?next=/admin/sellers');
      return;
    }
    if (user.role !== 'ADMIN' && user.role !== 'SUPER_ADMIN') {
      router.replace('/');
      return;
    }

    let active = true;
    Promise.all([api.adminStores(), api.adminAnalytics()])
      .then(([nextStores, nextAnalytics]) => {
        if (!active) return;
        setStores(nextStores);
        setAnalytics(nextAnalytics);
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

  async function createSeller(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setNotice('');
    setTemporaryPassword('');
    try {
      const created = await api.createSellerAccount({
        ...form,
        phoneNumber: form.phoneNumber || undefined,
        storeDescription: form.storeDescription || undefined,
        tinNumber: form.tinNumber || undefined,
      });
      setTemporaryPassword(created.temporaryPassword);
      setNotice(`Seller account for ${created.owner.email} created. The store is pending verification.`);
      setForm(initialForm);
      await loadData();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not create seller account.');
    } finally {
      setSaving(false);
    }
  }

  async function changeStatus(store: AdminStore) {
    const status = nextStatus[store.status];
    setError('');
    setNotice('');
    try {
      await api.updateStoreStatus(store.id, status);
      await loadData();
      setNotice(`${store.name} status changed to ${status.replaceAll('_', ' ').toLowerCase()}.`);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not update store status.');
    }
  }

  if (loadingSession || loading || !user || (user.role !== 'ADMIN' && user.role !== 'SUPER_ADMIN')) {
    return <main className="min-h-screen flex items-center justify-center text-slate-300"><Loader2 className="mr-2 h-5 w-5 animate-spin" />Loading seller management...</main>;
  }

  return (
    <main className="min-h-screen bg-ethio-dark px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="flex flex-col gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-7 w-7 text-ethio-accent" />
              <h1 className="text-3xl font-extrabold">Seller management</h1>
            </div>
            <p className="mt-2 text-sm text-slate-400">Create seller accounts and verify stores before they can list products.</p>
          </div>
          <button onClick={() => router.push('/admin/dashboard')} className="rounded-xl border border-white/10 px-4 py-2 text-sm hover:bg-white/5">
            Admin dashboard
          </button>
        </header>

        {error && <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200"><AlertCircle className="mr-2 inline h-4 w-4" />{error}</div>}
        {notice && <div role="status" className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-200"><CheckCircle className="mr-2 inline h-4 w-4" />{notice}</div>}
        {temporaryPassword && (
          <section className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-4">
            <p className="text-sm font-bold text-amber-200">Generated initial password</p>
            <p className="mt-2 break-all rounded-lg bg-slate-950/60 p-3 font-mono text-white">{temporaryPassword}</p>
            <p className="mt-2 text-xs text-amber-100/80">Share this with the seller through a secure channel. It will not be shown again.</p>
          </section>
        )}

        {analytics && (
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Total users', analytics.totalUsers],
              ['Stores', analytics.totalStores],
              ['Pending verification', analytics.pendingStores],
              ['Gross merchandise value', formatMoney(analytics.gmv)],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
                <p className="mt-2 text-2xl font-bold text-white">{value}</p>
              </div>
            ))}
          </section>
        )}

        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <form onSubmit={createSeller} className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div className="mb-5 flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-ethio-accent" />
              <h2 className="text-lg font-bold">Create seller account</h2>
            </div>
            {([
              ['fullName', 'Seller full name', 'text'],
              ['email', 'Seller email', 'email'],
              ['phoneNumber', 'Phone number (optional)', 'tel'],
              ['storeName', 'Store name', 'text'],
              ['storeSlug', 'Store URL slug', 'text'],
              ['storeDescription', 'Store description (optional)', 'text'],
              ['tinNumber', 'TIN (optional)', 'text'],
            ] as const).map(([field, label, type]) => (
              <label key={field} className="block text-sm text-slate-300">
                {label}
                <input
                  type={type}
                  required={!['phoneNumber', 'storeDescription', 'tinNumber'].includes(field)}
                  minLength={field === 'fullName' || field === 'storeName' || field === 'storeSlug' ? 1 : undefined}
                  value={form[field]}
                  onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.value }))}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-ethio-accent"
                />
              </label>
            ))}
            <button disabled={saving} className="w-full rounded-xl bg-ethio-accent px-4 py-3 font-bold text-ethio-dark disabled:opacity-60">
              {saving ? 'Creating account...' : 'Create pending seller'}
            </button>
          </form>

          <section className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
            <div className="border-b border-white/10 p-6">
              <h2 className="text-lg font-bold">Seller stores</h2>
              <p className="mt-1 text-sm text-slate-400">Only active, verified stores can manage product listings.</p>
            </div>
            {stores.length === 0 ? (
              <p className="p-6 text-sm text-slate-400">No stores have been created yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="bg-slate-900/70 text-xs uppercase text-slate-400">
                    <tr><th className="p-4">Store / seller</th><th className="p-4">Status</th><th className="p-4">Products / orders</th><th className="p-4">Action</th></tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {stores.map((store) => (
                      <tr key={store.id}>
                        <td className="p-4">
                          <p className="font-semibold text-white">{store.name}</p>
                          <p className="mt-1 text-xs text-slate-400">{store.owner.fullName} · {store.owner.email}</p>
                          {store.tinNumber && <p className="mt-1 text-xs text-slate-500">TIN: {store.tinNumber}</p>}
                        </td>
                        <td className="p-4 text-xs">{store.status.replaceAll('_', ' ')}</td>
                        <td className="p-4 text-xs text-slate-300">{store._count.products} / {store._count.orders}</td>
                        <td className="p-4">
                          <button
                            onClick={() => changeStatus(store)}
                            className="rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold hover:bg-white/10"
                          >
                            {store.status === 'PENDING_VERIFICATION' ? 'Verify seller' : store.status === 'ACTIVE' ? 'Suspend' : 'Reactivate'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </section>
      </div>
    </main>
  );
}
