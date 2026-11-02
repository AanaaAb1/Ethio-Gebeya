'use client';

import { FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertCircle, ArrowLeft, Loader2, Package, Plus } from 'lucide-react';
import { ProductCategory, api } from '@/lib/api';
import { useCommerce } from '@/context/CommerceContext';

export default function NewProductPage() {
  const { user, loadingSession } = useCommerce();
  const router = useRouter();
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [form, setForm] = useState({
    name: '',
    slug: '',
    description: '',
    basePrice: '',
    salePrice: '',
    categoryId: '',
    initialStock: '1',
    imageUrl: '',
  });
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (loadingSession) return;
    if (!user) {
      router.replace('/login?next=/seller/new-product');
      return;
    }
    if (user.role !== 'SELLER') {
      router.replace('/');
      return;
    }

    let active = true;
    api.categories()
      .then((result) => {
        if (active) {
          setCategories(result);
          setForm((current) => ({ ...current, categoryId: current.categoryId || result[0]?.id || '' }));
        }
      })
      .catch((requestError: Error) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoadingCategories(false);
      });

    return () => {
      active = false;
    };
  }, [loadingSession, router, user]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      await api.createSellerProduct({
        name: form.name,
        slug: form.slug,
        description: form.description,
        basePrice: Number(form.basePrice),
        salePrice: form.salePrice ? Number(form.salePrice) : undefined,
        categoryId: form.categoryId,
        images: form.imageUrl ? [form.imageUrl] : [],
        initialStock: Number(form.initialStock),
      });
      router.push('/seller/dashboard');
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not create product.');
    } finally {
      setSaving(false);
    }
  }

  if (loadingSession || loadingCategories || !user || user.role !== 'SELLER') {
    return <main className="flex min-h-screen items-center justify-center text-slate-300"><Loader2 className="mr-2 h-5 w-5 animate-spin" />Loading product form...</main>;
  }

  return (
    <main className="min-h-screen bg-ethio-dark px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <Link href="/seller/dashboard" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
          <ArrowLeft className="h-4 w-4" /> Seller dashboard
        </Link>
        <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <h1 className="flex items-center gap-2 text-2xl font-extrabold"><Package className="h-6 w-6 text-ethio-accent" />Add a product</h1>
          <p className="mt-2 text-sm text-slate-400">Products are created in your verified store and use live marketplace categories.</p>
          {error && <div role="alert" className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200"><AlertCircle className="mr-2 inline h-4 w-4" />{error}</div>}
          {categories.length === 0 ? (
            <p className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/10 p-4 text-sm text-amber-100">No product categories are available. Ask an administrator to add one.</p>
          ) : (
            <form onSubmit={submit} className="mt-6 space-y-4">
              <label className="block text-sm text-slate-300">Product name
                <input required value={form.name} onChange={(event) => {
                  const name = event.target.value;
                  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                  setForm((current) => ({ ...current, name, slug }));
                }} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white" />
              </label>
              <label className="block text-sm text-slate-300">Product URL slug
                <input required pattern="[a-z0-9-]+" value={form.slug} onChange={(event) => setForm((current) => ({ ...current, slug: event.target.value }))} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 font-mono text-white" />
              </label>
              <label className="block text-sm text-slate-300">Category
                <select required value={form.categoryId} onChange={(event) => setForm((current) => ({ ...current, categoryId: event.target.value }))} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white">
                  {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
                </select>
              </label>
              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block text-sm text-slate-300">Price (ETB)
                  <input required type="number" min="0.01" step="0.01" value={form.basePrice} onChange={(event) => setForm((current) => ({ ...current, basePrice: event.target.value }))} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white" />
                </label>
                <label className="block text-sm text-slate-300">Sale price (optional)
                  <input type="number" min="0.01" step="0.01" value={form.salePrice} onChange={(event) => setForm((current) => ({ ...current, salePrice: event.target.value }))} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white" />
                </label>
                <label className="block text-sm text-slate-300">Initial stock
                  <input required type="number" min="0" step="1" value={form.initialStock} onChange={(event) => setForm((current) => ({ ...current, initialStock: event.target.value }))} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white" />
                </label>
              </div>
              <label className="block text-sm text-slate-300">Description
                <textarea required rows={5} value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white" />
              </label>
              <label className="block text-sm text-slate-300">Product image URL (optional)
                <input type="url" value={form.imageUrl} onChange={(event) => setForm((current) => ({ ...current, imageUrl: event.target.value }))} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white" />
              </label>
              <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-ethio-accent px-5 py-3 font-bold text-ethio-dark disabled:opacity-60">
                <Plus className="h-4 w-4" />{saving ? 'Saving product...' : 'Create product'}
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
