// Standard API Response Wrapper
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: any;
  timestamp: string;
}

// User Context Payload in JWT Tokens
export interface JwtPayload {
  sub: string; // User ID
  email: string;
  role: 'SUPER_ADMIN' | 'ADMIN' | 'SELLER' | 'BUYER' | 'LOGISTICS';
  fullName: string;
}

// Payment Initiation Request/Response Contracts
export interface InitiatePaymentDto {
  orderId: string;
  amount: number;
  provider: 'TELEBIRR' | 'CHAPA' | 'CASH_ON_DELIVERY' | 'STRIPE';
  customerEmail: string;
  customerName: string;
  phoneNumber?: string;
  returnUrl: string;
}

export interface PaymentInitiationResult {
  transactionRef: string;
  checkoutUrl?: string;
  provider: string;
  status: 'PENDING' | 'SUCCESSFUL' | 'FAILED';
  instructions?: string;
}

// Product Filter Query Parameters
export interface ProductQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  categoryId?: string;
  storeId?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'createdAt' | 'price' | 'rating';
  sortOrder?: 'asc' | 'desc';
}

// Ethiopian Address Structure
export interface EthiopianAddress {
  recipientName: string;
  phoneNumber: string;
  region: string;
  subCity: string;
  woreda?: string;
  landmark: string;
}
