'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Lock, Mail, Phone, ArrowRight } from 'lucide-react';
import { useCommerce } from '@/context/CommerceContext';

export default function RegisterPage() {
  const [form, setForm] = useState({ fullName: '', email: '', phoneNumber: '', password: '' });
  const [error, setError] = useState(''); const [loading, setLoading] = useState(false);
  const { register } = useCommerce(); const router = useRouter();
  async function submit(event: React.FormEvent) { event.preventDefault(); setLoading(true); setError(''); try { await register(form); router.push('/customer/dashboard'); } catch (error: any) { setError(error.message || 'Registration failed'); } finally { setLoading(false); } }
  const field = (key: keyof typeof form, label: string, Icon: any, type = 'text') => <label className="block text-xs text-slate-300">{label}<div className="relative mt-1"><Icon className="absolute left-3 top-3.5 w-4 h-4 text-slate-500"/><input type={type} required={key !== 'phoneNumber'} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="w-full bg-slate-900 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white"/></div></label>;
  return <div className="min-h-[80vh] flex items-center justify-center p-4"><form onSubmit={submit} className="max-w-md w-full glass-panel p-10 rounded-3xl border border-white/10 space-y-5">
    <div className="text-center"><h1 className="text-3xl font-extrabold text-white">Create your account</h1><p className="text-sm text-slate-400 mt-2">Join Ethio Gebeya as a customer.</p></div>
    {error && <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-xl text-red-300 text-xs">{error}</div>}
    {field('fullName', 'Full name', User)}{field('email', 'Email address', Mail, 'email')}{field('phoneNumber', 'Phone number (optional)', Phone)}{field('password', 'Password (minimum 8 characters)', Lock, 'password')}
    <button disabled={loading} className="w-full py-3 rounded-xl bg-ethio-accent text-ethio-dark font-bold flex justify-center items-center gap-2">{loading ? 'Creating account...' : 'Register'}<ArrowRight className="w-4 h-4"/></button>
    <p className="text-center text-xs text-slate-400">Already registered? <Link className="text-ethio-accent font-bold" href="/login">Sign in</Link></p>
  </form></div>;
}
