'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Star, ShoppingBag, Store, Truck } from 'lucide-react';
import { api, Product } from '@/lib/api';
import { useCommerce } from '@/context/CommerceContext';
import { formatMoney } from '@/lib/format';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>(); const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null); const [selected, setSelected] = useState(''); const [quantity, setQuantity] = useState(1); const [error, setError] = useState('');
  const { addToCart } = useCommerce();
  useEffect(() => { api.product(slug).then((item) => { setProduct(item); setSelected(item.variants[0]?.id || ''); }).catch((e) => setError(e.message)); }, [slug]);
  if (error) return <div className="max-w-4xl mx-auto p-12 text-red-400">{error}</div>;
  if (!product) return <div className="max-w-4xl mx-auto p-12 text-slate-400">Loading product...</div>;
  const variant = product.variants.find((item) => item.id === selected); const price = variant?.price ?? product.salePrice ?? product.basePrice;
  function buyNow() { addToCart(product!, variant, quantity); router.push('/checkout'); }
  return <div className="max-w-7xl mx-auto px-4 py-10 grid lg:grid-cols-2 gap-10">
    <div className="space-y-4"><div className="glass-panel rounded-3xl overflow-hidden h-[440px]">{product.images[0] ? <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover"/> : <div className="h-full flex items-center justify-center text-8xl">🛍️</div>}</div></div>
    <div className="space-y-6"><div className="flex items-center gap-2 text-xs text-slate-400"><Store className="w-4 h-4 text-ethio-accent"/>{product.store.name}<Star className="w-4 h-4 text-amber-400 fill-amber-400"/>{product.rating} ({product.reviewCount})</div>
      <h1 className="text-3xl font-black text-white">{product.name}</h1><p className="text-slate-300">{product.description}</p>
      <div className="glass-card p-5 rounded-2xl"><span className="text-3xl font-black text-white">{formatMoney(price)}</span></div>
      {product.variants.length > 0 && <div className="space-y-2"><label className="text-xs uppercase text-slate-400 font-bold">Select variant</label><div className="grid sm:grid-cols-2 gap-2">{product.variants.map((item) => <button key={item.id} disabled={item.stock < 1} onClick={() => setSelected(item.id)} className={`p-3 text-left rounded-xl border text-xs ${selected === item.id ? 'border-ethio-accent bg-ethio-accent/20 text-white' : 'border-white/10 text-slate-300'}`}>{item.name}<span className="block text-emerald-400">{formatMoney(item.price)} · {item.stock} available</span></button>)}</div></div>}
      <div className="flex items-center gap-3"><label className="text-xs text-slate-400">Quantity</label><input type="number" min={1} max={variant?.stock || 99} value={quantity} onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))} className="w-20 bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-white"/></div>
      <div className="glass-card p-4 rounded-xl text-xs text-slate-300 flex gap-2"><Truck className="w-4 h-4 text-emerald-400"/>Delivery fee and final total are calculated securely by the server.</div>
      <div className="grid sm:grid-cols-2 gap-3"><button onClick={() => addToCart(product, variant, quantity)} className="py-4 rounded-2xl border border-ethio-accent text-ethio-accent font-bold">Add to cart</button><button onClick={buyNow} className="py-4 rounded-2xl bg-ethio-accent text-ethio-dark font-black flex justify-center gap-2"><ShoppingBag className="w-5 h-5"/>Buy now</button></div>
    </div>
  </div>;
}
