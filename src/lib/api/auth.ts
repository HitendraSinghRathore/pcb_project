import { apiClient } from '../api';
import { User } from '../../types';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  acceptTerms: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

export const authApi = {
  login: (data: LoginRequest) => 
    apiClient.post<AuthResponse>('/auth/login', data),
    
  register: (data: RegisterRequest) => 
    apiClient.post<AuthResponse>('/auth/register', data),
    
  googleLogin: (token: string) => 
    apiClient.post<AuthResponse>('/auth/google', { token }),
    
  logout: () => 
    apiClient.post('/auth/logout'),
    
  refreshToken: (refreshToken: string) => 
    apiClient.post<AuthResponse>('/auth/refresh', { refreshToken }),
    
  getProfile: () => 
    apiClient.get<User>('/auth/profile'),
    
  updateProfile: (data: Partial<User>) => 
    apiClient.put<User>('/auth/profile', data),
};