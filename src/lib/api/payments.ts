import { apiClient } from '../api';

export interface RazorpayOrderRequest {
  amount: number;
  currency: string;
  receipt?: string;
  notes?: Record<string, string>;
}

export interface RazorpayOrderResponse {
  id: string;
  amount: number;
  currency: string;
  status: string;
  receipt: string;
  created_at: number;
}

export interface PaymentVerificationRequest {
  payment_id: string;
  order_id: string;
  signature: string;
}

export interface PaymentVerificationResponse {
  verified: boolean;
  payment_id: string;
  order_id: string;
}

export const paymentsApi = {
  // Razorpay Integration
  createRazorpayOrder: (data: RazorpayOrderRequest) =>
    apiClient.post<RazorpayOrderResponse>('/payments/razorpay/create-order', data),

  verifyRazorpayPayment: (data: PaymentVerificationRequest) =>
    apiClient.post<PaymentVerificationResponse>('/payments/razorpay/verify', data),

  // Order Management
  createOrder: (data: {
    items: any[];
    shipping_address: any;
    billing_address: any;
    payment_method: string;
    notes?: string;
  }) =>
    apiClient.post('/orders', data),

  getOrderStatus: (orderId: string) =>
    apiClient.get(`/orders/${orderId}/status`),

  // Payment Methods
  getPaymentMethods: () =>
    apiClient.get('/payments/methods'),

  addPaymentMethod: (data: {
    type: string;
    details: Record<string, any>;
  }) =>
    apiClient.post('/payments/methods', data),

  deletePaymentMethod: (methodId: string) =>
    apiClient.delete(`/payments/methods/${methodId}`),
};