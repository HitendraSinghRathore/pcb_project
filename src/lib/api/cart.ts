import { apiClient } from '../api';
import { CartItem } from '../../types';

export const cartApi = {
  getCart: () => 
    apiClient.get<CartItem[]>('/cart'),
    
  addItem: (item: Omit<CartItem, 'id' | 'createdAt'>) => 
    apiClient.post<CartItem>('/cart/items', item),
    
  updateItem: (id: string, data: Partial<CartItem>) => 
    apiClient.put<CartItem>(`/cart/items/${id}`, data),
    
  removeItem: (id: string) => 
    apiClient.delete(`/cart/items/${id}`),
    
  clearCart: () => 
    apiClient.delete('/cart'),
};