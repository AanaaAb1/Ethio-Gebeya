'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api, AuthSession, AuthUser, Product, ProductVariant } from '@/lib/api';

export interface CartItem { product: Product; variant?: ProductVariant; quantity: number; }
interface CommerceValue {
  user: AuthUser | null; loadingSession: boolean; cart: CartItem[]; cartCount: number;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (input: { fullName: string; email: string; phoneNumber?: string; password: string }) => Promise<AuthUser>;
  logout: () => void; addToCart: (product: Product, variant?: ProductVariant, quantity?: number) => void;
  updateQuantity: (productId: string, variantId: string | undefined, quantity: number) => void;
  removeFromCart: (productId: string, variantId?: string) => void; clearCart: () => void;
}
const CommerceContext = createContext<CommerceValue | null>(null);
const CART_KEY = 'eg_cart';

export function CommerceProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loadingSession, setLoadingSession] = useState(true);
  useEffect(() => {
    const saved = localStorage.getItem(CART_KEY);
    if (saved) try { setCart(JSON.parse(saved)); } catch { localStorage.removeItem(CART_KEY); }
    if (!localStorage.getItem('eg_access_token')) return setLoadingSession(false);
    api.me().then(setUser).catch(() => { localStorage.removeItem('eg_access_token'); localStorage.removeItem('eg_refresh_token'); }).finally(() => setLoadingSession(false));
  }, []);
  useEffect(() => { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }, [cart]);
  const saveSession = useCallback((session: AuthSession) => { localStorage.setItem('eg_access_token', session.accessToken); localStorage.setItem('eg_refresh_token', session.refreshToken); setUser(session.user); return session.user; }, []);
  const login = useCallback(async (email: string, password: string) => saveSession(await api.login({ email, password })), [saveSession]);
  const register = useCallback(async (input: { fullName: string; email: string; phoneNumber?: string; password: string }) => saveSession(await api.register({ ...input, role: 'BUYER' })), [saveSession]);
  const logout = useCallback(() => { localStorage.removeItem('eg_access_token'); localStorage.removeItem('eg_refresh_token'); setUser(null); }, []);
  const addToCart = useCallback((product: Product, variant?: ProductVariant, quantity = 1) => setCart((items) => {
    const found = items.findIndex((item) => item.product.id === product.id && item.variant?.id === variant?.id);
    return found < 0 ? [...items, { product, variant, quantity }] : items.map((item, index) => index === found ? { ...item, quantity: item.quantity + quantity } : item);
  }), []);
  const updateQuantity = useCallback((productId: string, variantId: string | undefined, quantity: number) => setCart((items) => items.map((item) => item.product.id === productId && item.variant?.id === variantId ? { ...item, quantity } : item).filter((item) => item.quantity > 0)), []);
  const removeFromCart = useCallback((productId: string, variantId?: string) => setCart((items) => items.filter((item) => !(item.product.id === productId && item.variant?.id === variantId))), []);
  const clearCart = useCallback(() => setCart([]), []);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const value = useMemo(() => ({ user, loadingSession, cart, cartCount, login, register, logout, addToCart, updateQuantity, removeFromCart, clearCart }), [user, loadingSession, cart, cartCount, login, register, logout, addToCart, updateQuantity, removeFromCart, clearCart]);
  return <CommerceContext.Provider value={value}>{children}</CommerceContext.Provider>;
}
export function useCommerce() { const value = useContext(CommerceContext); if (!value) throw new Error('CommerceProvider is missing'); return value; }