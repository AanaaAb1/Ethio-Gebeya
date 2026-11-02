'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, CheckCircle, CreditCard, Loader2, MapPin, ShoppingBag, Trash2 } from 'lucide-react';
import { CouponValidation, PaymentProviderAvailability, api } from '@/lib/api';
import { useCommerce } from '@/context/CommerceContext';
import { formatMoney } from '@/lib/format';

export default function CheckoutPage() {
  const { cart, user, removeFromCart, updateQuantity, clearCart } = useCommerce();
  const router = useRouter();
  const [address, setAddress] = useState({
    recipientName: '',
    phoneNumber: '',
    region: 'Addis Ababa',
    subCity: 'Bole',
    woreda: '',
    landmark: '',
  });
  const [provider, setProvider] = useState<'CHAPA' | 'TELEBIRR'>('CHAPA');
  const [providers, setProviders] = useState<PaymentProviderAvailability | null>(null);
  const [couponCode, setCouponCode] = useState('');
  const [coupon, setCoupon] = useState<CouponValidation | null>(null);
  const [couponError, setCouponError] = useState('');
  const [error, setError] = useState('');
  const [loadingProviders, setLoadingProviders] = useState(true);
  const [validatingCoupon, setValidatingCoupon] = useState(false);
  const [loading, setLoading] = useState(false);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + (item.variant?.price ?? item.product.salePrice ?? item.product.basePrice) * item.quantity, 0),
    [cart],
  );
  const shippingFee = address.region.toLowerCase().includes('addis') ? 150 : 350;
  const discount = coupon?.valid ? coupon.discountAmount : 0;
  const availableProviders = providers
    ? (Object.keys(providers) as Array<keyof PaymentProviderAvailability>).filter((name) => providers[name])
    : [];

  useEffect(() => {
    if (user) setAddress((current) => ({ ...current, recipientName: user.fullName, phoneNumber: user.phoneNumber || '' }));
  }, [user]);

  useEffect(() => {
    api.paymentProviders()
      .then(setProviders)
      .catch((requestError: Error) => setError(requestError.message))
      .finally(() => setLoadingProviders(false));
  }, []);

  async function applyCoupon() {
    setValidatingCoupon(true);
    setCouponError('');
    setCoupon(null);
    try {
      setCoupon(await api.validateCoupon(couponCode.trim(), subtotal));
    } catch (requestError) {
      setCouponError(requestError instanceof Error ? requestError.message : 'Coupon could not be validated.');
    } finally {
      setValidatingCoupon(false);
    }
  }

  async function placeOrder() {
    if (!user) {
      router.push('/login?next=/checkout');
      return;
    }
    if (!cart.length || !providers?.[provider]) return;

    setLoading(true);
    setError('');
    try {
      const order = await api.createOrder({
        items: cart.map((item) => ({
          productId: item.product.id,
          variantId: item.variant?.id,
          quantity: item.quantity,
        })),
        address,
        paymentMethod: provider,
        couponCode: coupon?.valid ? coupon.code : undefined,
      });
      const payment = await api.initiatePayment({
        orderId: order.id,
        provider,
        returnUrl: `${window.location.origin}/orders/${order.id}`,
      });
      clearCart();
      if (payment.checkoutUrl?.startsWith('https://')) {
        window.location.assign(payment.checkoutUrl);
      } else {
        router.push(`/orders/${order.id}`);
      }
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to place order.');
    } finally {
      setLoading(false);
    }
  }

  if (!cart.length) {
    return <main className="mx-auto max-w-3xl py-20 text-center"><ShoppingBag className="mx-auto h-12 w-12 text-slate-600" /><h1 className="mt-4 text-2xl font-bold text-white">Your cart is empty</h1><button onClick={() => router.push('/')} className="mt-4 text-ethio-accent">Browse products</button></main>;
  }

  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-12">
      <section className="space-y-5 rounded-3xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-7">
        <h1 className="flex items-center gap-2 text-2xl font-black text-white"><MapPin />Delivery details</h1>
        {error && <div role="alert" className="rounded-xl bg-red-500/10 p-3 text-sm text-red-300"><AlertCircle className="mr-2 inline h-4 w-4" />{error}</div>}
        <div className="grid gap-4 sm:grid-cols-2">
          {([
            ['recipientName', 'Recipient name'],
            ['phoneNumber', 'Phone number'],
            ['region', 'Region'],
            ['subCity', 'Sub-city'],
            ['woreda', 'Woreda (optional)'],
            ['landmark', 'Delivery landmark'],
          ] as const).map(([field, label]) => (
            <label key={field} className="text-xs text-slate-400">{label}
              <input
                required={field !== 'woreda'}
                value={address[field]}
                onChange={(event) => setAddress((current) => ({ ...current, [field]: event.target.value }))}
                className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900 p-3 text-white"
              />
            </label>
          ))}
        </div>

        <div>
          <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-white"><CreditCard className="h-4 w-4" />Payment provider</h2>
          {loadingProviders ? <p className="text-sm text-slate-400">Checking available payment methods...</p> : availableProviders.length ? (
            <div className="grid grid-cols-2 gap-3">
              {availableProviders.map((name) => (
                <button key={name} type="button" onClick={() => setProvider(name)} className={`rounded-xl border p-4 ${provider === name ? 'border-ethio-accent bg-ethio-accent/20 text-white' : 'border-white/10 text-slate-400'}`}>{name}</button>
              ))}
            </div>
          ) : <p className="rounded-xl border border-amber-400/20 bg-amber-400/10 p-4 text-sm text-amber-100">Online payments are not configured. No order has been placed. Please try again later.</p>}
        </div>

        <button disabled={loading || loadingProviders || !providers?.[provider] || !user} onClick={placeOrder} className="w-full rounded-2xl bg-ethio-accent py-4 font-black text-ethio-dark disabled:cursor-not-allowed disabled:opacity-50">
          {loading ? 'Creating secure order...' : !user ? 'Sign in to continue' : 'Place order & continue to payment'}
        </button>
        {!user && <button onClick={() => router.push('/login?next=/checkout')} className="w-full text-sm text-ethio-accent">Sign in to checkout</button>}
      </section>

      <aside className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-5">
        <h2 className="font-bold text-white">Order summary</h2>
        {cart.map((item) => {
          const unitPrice = item.variant?.price ?? item.product.salePrice ?? item.product.basePrice;
          return <div key={`${item.product.id}:${item.variant?.id || ''}`} className="flex gap-3 border-t border-white/10 pt-4">
            <div className="flex-1">
              <p className="font-bold text-white">{item.product.name}</p>
              <p className="text-xs text-slate-400">{item.variant?.name || 'Standard option'}</p>
              <input aria-label={`Quantity for ${item.product.name}`} type="number" min={1} max={item.variant?.stock || 99} value={item.quantity} onChange={(event) => updateQuantity(item.product.id, item.variant?.id, Number(event.target.value))} className="mt-2 w-16 rounded bg-slate-900 p-1 text-white" />
            </div>
            <div className="text-right text-sm font-bold text-ethio-accent">{formatMoney(unitPrice * item.quantity)}
              <button onClick={() => removeFromCart(item.product.id, item.variant?.id)} aria-label={`Remove ${item.product.name}`} className="ml-auto mt-2 block text-red-400"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>;
        })}
        <div className="flex gap-2 border-t border-white/10 pt-4">
          <input aria-label="Coupon code" placeholder="Coupon code" value={couponCode} onChange={(event) => { setCouponCode(event.target.value); setCoupon(null); setCouponError(''); }} className="min-w-0 flex-1 rounded-xl border border-white/10 bg-slate-900 p-3 text-xs text-white" />
          <button type="button" disabled={!couponCode.trim() || validatingCoupon} onClick={applyCoupon} className="rounded-xl border border-white/15 px-3 text-xs font-semibold text-white disabled:opacity-50">{validatingCoupon ? 'Checking' : 'Apply'}</button>
        </div>
        {couponError && <p role="alert" className="text-xs text-red-300">{couponError}</p>}
        {coupon?.valid && <p role="status" className="text-xs text-emerald-300"><CheckCircle className="mr-1 inline h-3.5 w-3.5" />{coupon.message}</p>}
        <div className="space-y-2 border-t border-white/10 pt-4 text-sm">
          <div className="flex justify-between text-slate-300"><span>Subtotal</span><span>{formatMoney(subtotal)}</span></div>
          {discount > 0 && <div className="flex justify-between text-emerald-300"><span>Discount</span><span>−{formatMoney(discount)}</span></div>}
          <div className="flex justify-between text-slate-300"><span>Delivery</span><span>{formatMoney(shippingFee)}</span></div>
          <div className="flex justify-between border-t border-white/10 pt-3 font-black text-white"><span>Estimated total</span><span>{formatMoney(Math.max(0, subtotal - discount) + shippingFee)}</span></div>
        </div>
        <p className="text-[11px] text-slate-500">The API recalculates the total, verifies stock, and consumes an eligible coupon when the order is placed.</p>
      </aside>
    </main>
  );
}
