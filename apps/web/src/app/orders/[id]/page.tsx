'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Download, MapPin, Truck } from 'lucide-react';
import { api, Order } from '@/lib/api';
import { formatDate, formatMoney } from '@/lib/format';

const stages = ['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED'];

export default function OrderDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState('');
  const [verifyingPayment, setVerifyingPayment] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadOrder() {
      try {
        let currentOrder = await api.order(id);
        const query = new URLSearchParams(window.location.search);
        const transactionRef = query.get('tx_ref') || query.get('txRef');
        const payment = transactionRef
          ? currentOrder.payments.find((entry) => entry.transactionRef === transactionRef)
          : undefined;

        if (payment) {
          setVerifyingPayment(true);
          await api.verifyPayment(payment.transactionRef, payment.provider);
          currentOrder = await api.order(id);
        }
        if (active) setOrder(currentOrder);
      } catch (requestError) {
        if (active) setError(requestError instanceof Error ? requestError.message : 'Could not load this order.');
      } finally {
        if (active) setVerifyingPayment(false);
      }
    }

    void loadOrder();
    return () => {
      active = false;
    };
  }, [id]);

  if (error) return <main className="mx-auto max-w-5xl p-12 text-red-400">{error}</main>;
  if (!order) return <main className="mx-auto max-w-5xl p-12 text-slate-400">{verifyingPayment ? 'Verifying your payment...' : 'Loading order...'}</main>;

  const stageIndex = stages.indexOf(order.status);
  const payment = order.payments[0];

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-10">
      {verifyingPayment && <p role="status" className="text-sm text-slate-400">Verifying payment with your provider...</p>}
      <header className="flex justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <div>
          <h1 className="text-2xl font-black text-white">{order.orderNumber}</h1>
          <p className="text-xs text-slate-400">Placed {formatDate(order.createdAt)}{payment ? ` · ${payment.provider} ${payment.status}` : ''}</p>
        </div>
        <button onClick={() => window.print()} className="flex gap-2 text-xs text-ethio-accent"><Download className="h-4 w-4" />Print invoice</button>
      </header>

      <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <h2 className="mb-6 flex gap-2 font-bold text-white"><Truck className="text-ethio-accent" />Order progress</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {stages.map((stage, index) => <div key={stage} className={`rounded-xl border p-3 text-xs ${index <= stageIndex ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300' : 'border-white/10 text-slate-500'}`}>{stage}</div>)}
        </div>
      </section>

      <div className="grid gap-8 md:grid-cols-12">
        <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:col-span-7">
          <h2 className="mb-3 font-bold text-white">Purchased items</h2>
          {order.items.map((item) => <div key={item.id} className="flex justify-between border-t border-white/10 py-4">
            <div><p className="font-bold text-white">{item.product.name}</p><p className="text-xs text-slate-400">{item.variant?.name || 'Standard'} · Qty {item.quantity}</p></div>
            <span className="font-bold text-ethio-accent">{formatMoney(item.totalPrice)}</span>
          </div>)}
          <div className="space-y-2 border-t border-white/10 pt-4 text-xs">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatMoney(order.subtotal)}</span></div>
            {order.discountAmount > 0 && <div className="flex justify-between text-emerald-300"><span>Discount</span><span>−{formatMoney(order.discountAmount)}</span></div>}
            <div className="flex justify-between"><span>Delivery</span><span>{formatMoney(order.shippingFee)}</span></div>
            <div className="flex justify-between pt-2 text-base font-black text-white"><span>Total</span><span>{formatMoney(order.totalAmount)}</span></div>
          </div>
        </section>
        <aside className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 text-sm md:col-span-5">
          <h2 className="mb-4 flex gap-2 font-bold text-white"><MapPin className="text-amber-400" />Delivery address</h2>
          {order.address ? <div className="space-y-1 text-slate-300">
            <p className="font-bold text-white">{order.address.recipientName}</p>
            <p>{order.address.phoneNumber}</p>
            <p>{order.address.subCity}, {order.address.region}</p>
            {order.address.woreda && <p>{order.address.woreda}</p>}
            <p>{order.address.landmark}</p>
          </div> : <p className="text-slate-500">No delivery address recorded.</p>}
        </aside>
      </div>
    </main>
  );
}
