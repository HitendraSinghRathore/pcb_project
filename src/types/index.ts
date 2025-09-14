export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  createdAt: string;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  pin: string;
  country: string;
  gstin?: string;
  isDefault: boolean;
}

export interface CartItem {
  id: string;
  serviceType: 'pcb' | 'flex' | 'stencil' | 'sourcing' | 'layout';
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  leadTime: string;
  payload: Record<string, any>;
  createdAt: string;
}

export interface Order {
  id: string;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  items: CartItem[];
  shipping: Address;
  billing: Address;
  subtotal: number;
  tax: number;
  freight: number;
  total: number;
  createdAt: string;
}

export interface SearchResult {
  id: string;
  type: 'page' | 'service' | 'resource' | 'order';
  title: string;
  description?: string;
  url: string;
  icon?: string;
}

export interface PriceBreakdown {
  unit: number;
  order: number;
  freight: number;
  tax: number;
  total: number;
}

export interface LeadTime {
  value: string;
  label: string;
  multiplier: number;
}