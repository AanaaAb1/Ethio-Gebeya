'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, Mail, ArrowRight } from 'lucide-react';
import { useCommerce } from '@/context/CommerceContext';

export default function LoginPage() {
  const [email, setEmail] = useState('buyer1@ethiogebeya.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useCommerce();
  const router = useRouter();
  async function submit(event: React.FormEvent) {
    event.preventDefault(); setLoading(true); setError('');
    try {
      const user = await login(email, password);
      const fallback = user.role === 'SELLER'
        ? '/seller/dashboard'
        : user.role === 'LOGISTICS'
          ? '/logistics/dashboard'
          : user.role.includes('ADMIN')
            ? '/admin/dashboard'
            : '/customer/dashboard';
      const requestedNext = new URLSearchParams(window.location.search).get('next');
      const next = requestedNext?.startsWith('/') && !requestedNext.startsWith('//') ? requestedNext : null;
      router.push(next || fallback);
    } catch (error: any) { setError(error.message || 'Invalid credentials'); } finally { setLoading(false); }
  }
  return <div className="min-h-[80vh] flex items-center justify-center p-4"><form onSubmit={submit} className="max-w-md w-full glass-panel p-10 rounded-3xl border border-white/10 space-y-6">
    <div className="text-center"><h1 className="text-3xl font-extrabold text-white">Welcome back</h1><p className="text-sm text-slate-400 mt-2">Sign in to continue shopping and tracking orders.</p></div>
    {error && <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-xl text-red-300 text-xs">{error}</div>}
    <label className="block text-xs text-slate-300">Email<div className="relative mt-1"><Mail className="absolute left-3 top-3.5 w-4 h-4 text-slate-500"/><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-900 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white"/></div></label>
    <label className="block text-xs text-slate-300">Password<div className="relative mt-1"><Lock className="absolute left-3 top-3.5 w-4 h-4 text-slate-500"/><input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-slate-900 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white"/></div></label>
    <button disabled={loading} className="w-full py-3 rounded-xl bg-ethio-accent text-ethio-dark font-bold flex justify-center items-center gap-2">{loading ? 'Authenticating...' : 'Sign In'}<ArrowRight className="w-4 h-4"/></button>
    <p className="text-center text-xs text-slate-400">New here? <Link className="text-ethio-accent font-bold" href="/register">Create a buyer account</Link></p>
  </form></div>;
}
