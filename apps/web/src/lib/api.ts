const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
export class ApiError extends Error { constructor(public status: number, public payload: any) { super(Array.isArray(payload?.message) ? payload.message.join(', ') : payload?.message || 'Request failed'); } }
export interface ProductVariant { id: string; sku: string; name: string; price: number; stock: number; attributes?: Record<string, string> | null; }
export interface Product { id: string; name: string; slug: string; description: string; basePrice: number; salePrice?: number | null; images: string[]; featured: boolean; rating: number; reviewCount: number; store: { id?: string; name: string; slug: string; rating?: number }; category: { id?: string; name: string; slug: string }; variants: ProductVariant[]; reviews?: Array<{ id: string; rating: number; title?: string | null; comment?: string | null; createdAt: string; user: { fullName: string; avatarUrl?: string | null } }>; }
export interface ProductList { items: Product[]; pagination: { total: number; page: number; limit: number; totalPages: number }; }
export interface AuthUser { id: string; email: string; fullName: string; phoneNumber?: string | null; role: string; isVerified: boolean; avatarUrl?: string | null; }
export interface AuthSession { user: AuthUser; accessToken: string; refreshToken: string; expiresIn: number; }
export type StoreStatus = 'PENDING_VERIFICATION' | 'ACTIVE' | 'SUSPENDED' | 'CLOSED';
export interface AdminStore {
  id: string;
  name: string;
  slug: string;
  status: StoreStatus;
  tinNumber?: string | null;
  createdAt: string;
  owner: { id: string; fullName: string; email: string; phoneNumber?: string | null };
  _count: { products: number; orders: number };
}
export interface AdminAnalytics {
  gmv: number;
  platformCommission: number;
  totalOrders: number;
  totalStores: number;
  activeStores: number;
  pendingStores: number;
  totalProducts: number;
  totalUsers: number;
}
export interface CreatedSellerAccount {
  owner: { id: string; email: string; fullName: string; role: string };
  store: { id: string; name: string; slug: string; status: StoreStatus };
  temporaryPassword: string;
}
export interface ProductCategory { id: string; name: string; slug: string; }
export interface SellerDashboard {
  store: {
    id: string;
    name: string;
    slug: string;
    status: StoreStatus;
    tinNumber?: string | null;
    rating: number;
    ratingCount: number;
    products: Array<{
      id: string;
      name: string;
      status: string;
      basePrice: number;
      variants: Array<{ id: string; sku: string; price: number; stock: number }>;
    }>;
  };
  storeStatus: StoreStatus;
  metrics: {
    totalRevenueETB: number;
    completedOrders: number;
    pendingOrders: number;
    activeListingsCount: number;
    rating: number;
  };
  recentOrders: Array<{
    id: string;
    orderNumber: string;
    status: string;
    totalAmount: number;
    createdAt: string;
    buyer: { fullName: string; phoneNumber?: string | null };
    items: Array<{ id: string; quantity: number; product: { name: string } }>;
  }>;
}
export interface LogisticsShipment {
  id: string;
  orderNumber: string;
  status: string;
  deliveryType: string;
  totalAmount: number;
  buyer: { fullName: string; phoneNumber?: string | null; email: string };
  address: {
    region: string;
    subCity: string;
    woreda?: string | null;
    landmark: string;
  };
  items: Array<{ id: string; quantity: number; product: { name: string; images: string[] } }>;
}
export interface LogisticsMetrics {
  totalOrders: number;
  deliveredCount: number;
  inTransitCount: number;
  pendingCount: number;
  successRate: string;
}
export interface PaymentProviderAvailability {
  CHAPA: boolean;
  TELEBIRR: boolean;
}
export interface CouponValidation {
  valid: boolean;
  code: string;
  discountAmount: number;
  finalSubtotal: number;
  message: string;
}
export interface Order { id: string; orderNumber: string; status: string; subtotal: number; shippingFee: number; discountAmount: number; totalAmount: number; createdAt: string; store: { name: string; slug: string }; items: Array<{ id: string; quantity: number; unitPrice: number; totalPrice: number; product: Product; variant?: ProductVariant | null }>; address?: { recipientName: string; phoneNumber: string; region: string; subCity: string; woreda?: string | null; landmark: string }; payments: Array<{ id: string; transactionRef: string; provider: string; status: string; amount: number }>; }
async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = typeof window === 'undefined' ? null : localStorage.getItem('eg_access_token');
  const response = await fetch(`${API_URL}${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers }, cache: options.cache || 'no-store' });
  const payload = await response.json().catch(() => null);
  if (!response.ok) throw new ApiError(response.status, payload || { message: 'Request failed' });
  return (payload?.data ?? payload) as T;
}
export const api = {
  register: (body: { fullName: string; email: string; phoneNumber?: string; password: string }) => request<AuthSession>('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body: { email: string; password: string }) => request<AuthSession>('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  me: () => request<AuthUser>('/auth/me'),
  products: (params: Record<string, string | number | boolean | undefined> = {}) => { const query = new URLSearchParams(); Object.entries(params).forEach(([key, value]) => value !== undefined && query.set(key, String(value))); return request<ProductList>(`/products${query.size ? `?${query}` : ''}`); },
  product: (slug: string) => request<Product>(`/products/${slug}`),
  createOrder: (body: unknown) => request<Order>('/orders', { method: 'POST', body: JSON.stringify(body) }),
  myOrders: () => request<Order[]>('/orders/my-orders'),
  order: (id: string) => request<Order>(`/orders/${id}`),
  initiatePayment: (body: { orderId: string; provider: 'CHAPA' | 'TELEBIRR'; returnUrl: string }) => request<{ transactionRef: string; checkoutUrl: string; provider: string; status: string }>('/payments/initiate', { method: 'POST', body: JSON.stringify(body) }),
  verifyPayment: (transactionRef: string, provider: string) => request<{ status: string }>(`/payments/verify?txRef=${encodeURIComponent(transactionRef)}&provider=${encodeURIComponent(provider)}`),
  paymentProviders: () => request<PaymentProviderAvailability>('/payments/providers'),
  validateCoupon: (code: string, orderSubtotal: number) => request<CouponValidation>('/coupons/validate', { method: 'POST', body: JSON.stringify({ code, orderSubtotal }) }),
  adminStores: () => request<AdminStore[]>('/admin/stores'),
  adminAnalytics: () => request<AdminAnalytics>('/admin/analytics'),
  createSellerAccount: (body: { email: string; fullName: string; phoneNumber?: string; storeName: string; storeSlug: string; storeDescription?: string; tinNumber?: string }) => request<CreatedSellerAccount>('/admin/sellers', { method: 'POST', body: JSON.stringify(body) }),
  updateStoreStatus: (id: string, status: StoreStatus) => request<AdminStore>(`/admin/stores/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  categories: () => request<ProductCategory[]>('/products/categories'),
  sellerDashboard: () => request<SellerDashboard>('/seller/dashboard'),
  createSellerProduct: (body: { name: string; slug: string; description: string; basePrice: number; salePrice?: number; categoryId: string; images: string[]; initialStock: number }) => request<Product>('/seller/products', { method: 'POST', body: JSON.stringify(body) }),
  updateSellerStock: (productId: string, stock: number) => request<Product>(`/seller/products/${productId}/stock`, { method: 'PATCH', body: JSON.stringify({ stock }) }),
  updateSellerOrderStatus: (orderId: string, status: 'PROCESSING' | 'SHIPPED') => request<unknown>(`/seller/orders/${orderId}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  logisticsShipments: () => request<LogisticsShipment[]>('/logistics/shipments'),
  logisticsMetrics: () => request<LogisticsMetrics>('/logistics/metrics'),
  updateShipmentStatus: (orderId: string, status: 'SHIPPED' | 'DELIVERED') => request<LogisticsShipment>(`/logistics/shipments/${orderId}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  wishlist: () => request<Product[]>('/wishlist'),
  toggleWishlist: (productId: string) => request<{ message: string; isSaved: boolean }>('/wishlist', { method: 'POST', body: JSON.stringify({ productId }) }),
};
