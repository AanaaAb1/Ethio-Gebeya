const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
export class ApiError extends Error { constructor(public status: number, public payload: any) { super(Array.isArray(payload?.message) ? payload.message.join(', ') : payload?.message || 'Request failed'); } }
export interface ProductVariant { id: string; sku: string; name: string; price: number; stock: number; attributes?: Record<string, string> | null; }
export interface Product { id: string; name: string; slug: string; description: string; basePrice: number; salePrice?: number | null; images: string[]; featured: boolean; rating: number; reviewCount: number; store: { id?: string; name: string; slug: string; rating?: number }; category: { id?: string; name: string; slug: string }; variants: ProductVariant[]; reviews?: Array<{ id: string; rating: number; title?: string | null; comment?: string | null; createdAt: string; user: { fullName: string; avatarUrl?: string | null } }>; }
export interface ProductList { items: Product[]; pagination: { total: number; page: number; limit: number; totalPages: number }; }
export interface AuthUser { id: string; email: string; fullName: string; phoneNumber?: string | null; role: string; isVerified: boolean; avatarUrl?: string | null; }
export interface AuthSession { user: AuthUser; accessToken: string; refreshToken: string; expiresIn: number; }
export interface Order { id: string; orderNumber: string; status: string; subtotal: number; shippingFee: number; totalAmount: number; createdAt: string; store: { name: string; slug: string }; items: Array<{ id: string; quantity: number; unitPrice: number; totalPrice: number; product: Product; variant?: ProductVariant | null }>; address?: { recipientName: string; phoneNumber: string; region: string; subCity: string; woreda?: string | null; landmark: string }; payments: Array<{ id: string; transactionRef: string; provider: string; status: string; amount: number }>; }
async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = typeof window === 'undefined' ? null : localStorage.getItem('eg_access_token');
  const response = await fetch(`${API_URL}${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers }, cache: options.cache || 'no-store' });
  const payload = await response.json().catch(() => null);
  if (!response.ok) throw new ApiError(response.status, payload || { message: 'Request failed' });
  return (payload?.data ?? payload) as T;
}
export const api = {
  register: (body: { fullName: string; email: string; phoneNumber?: string; password: string; role?: 'BUYER' | 'SELLER' }) => request<AuthSession>('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body: { email: string; password: string }) => request<AuthSession>('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  me: () => request<AuthUser>('/auth/me'),
  products: (params: Record<string, string | number | boolean | undefined> = {}) => { const query = new URLSearchParams(); Object.entries(params).forEach(([key, value]) => value !== undefined && query.set(key, String(value))); return request<ProductList>(`/products${query.size ? `?${query}` : ''}`); },
  product: (slug: string) => request<Product>(`/products/${slug}`),
  createOrder: (body: unknown) => request<Order>('/orders', { method: 'POST', body: JSON.stringify(body) }),
  myOrders: () => request<Order[]>('/orders/my-orders'),
  order: (id: string) => request<Order>(`/orders/${id}`),
  initiatePayment: (body: { orderId: string; provider: 'CHAPA' | 'TELEBIRR'; returnUrl: string }) => request<{ transactionRef: string; checkoutUrl: string; provider: string; status: string }>('/payments/initiate', { method: 'POST', body: JSON.stringify(body) }),
};
