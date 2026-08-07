'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, CreditCard, ShoppingBag, Trash2 } from 'lucide-react';
import { api } from '@/lib/api';
import { useCommerce } from '@/context/CommerceContext';
import { formatMoney } from '@/lib/format';

export default function CheckoutPage() {
  const { cart, user, removeFromCart, updateQuantity, clearCart } = useCommerce(); const router = useRouter();
  const [address, setAddress] = useState({ recipientName: user?.fullName || '', phoneNumber: user?.phoneNumber || '', region: 'Addis Ababa', subCity: 'Bole', woreda: '', landmark: '' });
  const [provider, setProvider] = useState<'CHAPA'|'TELEBIRR'>('CHAPA'); const [couponCode, setCouponCode] = useState(''); const [error, setError] = useState(''); const [loading, setLoading] = useState(false);
  const subtotal = cart.reduce((sum, item) => sum + (item.variant?.price ?? item.product.salePrice ?? item.product.basePrice) * item.quantity, 0);
  async function placeOrder() {
    if (!user) return router.push('/login?next=/checkout'); if (!cart.length) return;
    setLoading(true); setError('');
    try {
      const order = await api.createOrder({ items: cart.map((item) => ({ productId: item.product.id, variantId: item.variant?.id, quantity: item.quantity })), address, couponCode: couponCode.trim() || undefined });
      const payment = await api.initiatePayment({ orderId: order.id, provider, returnUrl: `${window.location.origin}/orders/${order.id}` });
      clearCart();
      if (payment.checkoutUrl.startsWith('http')) window.location.assign(payment.checkoutUrl); else router.push(`/orders/${order.id}`);
    } catch (e: any) { setError(e.message || 'Unable to place order'); } finally { setLoading(false); }
  }
  if (!cart.length) return <div className="max-w-3xl mx-auto py-20 text-center"><ShoppingBag className="w-12 h-12 text-slate-600 mx-auto"/><h1 className="text-2xl text-white font-bold mt-4">Your cart is empty</h1><button onClick={() => router.push('/')} className="mt-4 text-ethio-accent">Browse products</button></div>;
  return <div className="max-w-7xl mx-auto px-4 py-10 grid lg:grid-cols-12 gap-8"><section className="lg:col-span-7 glass-panel p-6 rounded-3xl space-y-5"><h1 className="text-2xl font-black text-white flex gap-2"><MapPin/>Delivery details</h1>
    {error && <div className="p-3 rounded-xl bg-red-500/20 text-red-300 text-xs">{error}</div>}
    <div className="grid sm:grid-cols-2 gap-4">{Object.entries(address).map(([key,value]) => <label key={key} className="text-xs text-slate-400">{key.replace(/([A-Z])/g,' $1')}<input required value={value} onChange={(e) => setAddress({...address,[key]:e.target.value})} className="mt-1 w-full bg-slate-900 border border-white/10 rounded-xl p-3 text-white"/></label>)}</div>
    <div><h2 className="text-sm font-bold text-white mb-3 flex gap-2"><CreditCard className="w-4 h-4"/>Payment gateway</h2><div className="grid grid-cols-2 gap-3">{(['CHAPA','TELEBIRR'] as const).map((item) => <button key={item} onClick={() => setProvider(item)} className={`p-4 rounded-xl border ${provider===item?'border-ethio-accent bg-ethio-accent/20 text-white':'border-white/10 text-slate-400'}`}>{item}</button>)}</div></div>
    <button disabled={loading} onClick={placeOrder} className="w-full py-4 rounded-2xl bg-ethio-accent text-ethio-dark font-black">{loading ? 'Creating secure order...' : 'Place order & continue to payment'}</button>
  </section><aside className="lg:col-span-5 glass-panel p-6 rounded-3xl space-y-4"><h2 className="font-bold text-white">Order summary</h2>{cart.map((item) => { const unitPrice = item.variant?.price ?? item.product.salePrice ?? item.product.basePrice; return <div key={`${item.product.id}:${item.variant?.id || ''}`} className="border-t border-white/10 pt-4 flex gap-3"><div className="flex-1"><p className="text-sm text-white font-bold">{item.product.name}</p><p className="text-xs text-slate-400">{item.variant?.name || 'Standard option'}</p><input type="number" min={1} max={item.variant?.stock || 99} value={item.quantity} onChange={(e) => updateQuantity(item.product.id,item.variant?.id,Number(e.target.value))} className="mt-2 w-16 bg-slate-900 text-white rounded p-1"/></div><div className="text-right text-sm text-ethio-accent font-bold">{formatMoney(unitPrice*item.quantity)}<button onClick={() => removeFromCart(item.product.id,item.variant?.id)} className="block ml-auto mt-2 text-red-400"><Trash2 className="w-4 h-4"/></button></div></div>})}
    <input placeholder="Coupon code (optional)" value={couponCode} onChange={(e)=>setCouponCode(e.target.value)} className="w-full bg-slate-900 border border-white/10 rounded-xl p-3 text-white text-xs"/><div className="border-t border-white/10 pt-4 flex justify-between text-white font-black"><span>Estimated subtotal</span><span>{formatMoney(subtotal)}</span></div><p className="text-[11px] text-slate-500">Discount, delivery fee, stock, and all prices are revalidated on the API before the order is saved.</p></aside></div>;
}
