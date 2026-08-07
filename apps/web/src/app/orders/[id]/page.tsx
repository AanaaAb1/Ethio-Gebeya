'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { MapPin, Truck, Download } from 'lucide-react';
import { api, Order } from '@/lib/api';
import { formatDate, formatMoney } from '@/lib/format';

const stages = ['PENDING','CONFIRMED','PROCESSING','SHIPPED','DELIVERED'];
export default function OrderDetailsPage() {
 const { id } = useParams<{id:string}>(); const [order,setOrder]=useState<Order|null>(null); const [error,setError]=useState('');
 useEffect(()=>{api.order(id).then(setOrder).catch((e)=>setError(e.message));},[id]);
 if(error) return <div className="max-w-5xl mx-auto p-12 text-red-400">{error}</div>; if(!order) return <div className="max-w-5xl mx-auto p-12 text-slate-400">Loading order...</div>;
 const stageIndex=stages.indexOf(order.status); const payment=order.payments[0];
 return <div className="max-w-5xl mx-auto px-4 py-10 space-y-8"><div className="glass-panel p-6 rounded-3xl flex justify-between"><div><h1 className="text-2xl font-black text-white">{order.orderNumber}</h1><p className="text-xs text-slate-400">Placed {formatDate(order.createdAt)} {payment ? `· ${payment.provider} ${payment.status}` : ''}</p></div><button onClick={()=>window.print()} className="text-xs text-ethio-accent flex gap-2"><Download className="w-4 h-4"/>Print invoice</button></div>
 <div className="glass-panel p-6 rounded-3xl"><h2 className="font-bold text-white flex gap-2 mb-6"><Truck className="text-ethio-accent"/>Order progress</h2><div className="grid grid-cols-2 sm:grid-cols-5 gap-3">{stages.map((stage,index)=><div key={stage} className={`p-3 rounded-xl border text-xs ${index<=stageIndex?'border-emerald-500 bg-emerald-500/10 text-emerald-300':'border-white/10 text-slate-500'}`}>{stage}</div>)}</div></div>
 <div className="grid md:grid-cols-12 gap-8"><div className="md:col-span-7 glass-panel p-6 rounded-3xl"><h2 className="text-white font-bold mb-3">Purchased items</h2>{order.items.map((item)=><div key={item.id} className="border-t border-white/10 py-4 flex justify-between"><div><p className="text-sm text-white font-bold">{item.product.name}</p><p className="text-xs text-slate-400">{item.variant?.name||'Standard'} · Qty {item.quantity}</p></div><span className="text-ethio-accent font-bold">{formatMoney(item.totalPrice)}</span></div>)}<div className="border-t border-white/10 pt-4 text-xs space-y-2"><div className="flex justify-between"><span>Subtotal</span><span>{formatMoney(order.subtotal)}</span></div><div className="flex justify-between"><span>Delivery</span><span>{formatMoney(order.shippingFee)}</span></div><div className="flex justify-between text-base font-black text-white"><span>Total</span><span>{formatMoney(order.totalAmount)}</span></div></div></div>
 <aside className="md:col-span-5 glass-panel p-6 rounded-3xl text-sm"><h2 className="text-white font-bold flex gap-2 mb-4"><MapPin className="text-amber-400"/>Delivery address</h2>{order.address ? <div className="text-slate-300 space-y-1"><p className="font-bold text-white">{order.address.recipientName}</p><p>{order.address.phoneNumber}</p><p>{order.address.subCity}, {order.address.region}</p>{order.address.woreda&&<p>{order.address.woreda}</p>}<p>{order.address.landmark}</p></div>:<p className="text-slate-500">No delivery address recorded.</p>}</aside></div></div>;
}
