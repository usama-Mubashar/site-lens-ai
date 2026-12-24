import { apiRequest } from './api';
import type {
  AuthSession,
  AuthStatusResponse,
} from '../types/auth';
import type {
  LoginFormData,
  RegisterFormData,
  ForgotPasswordFormData,
} from '../schemas/auth';

interface ApiResponseWrapper<T> {
  success: boolean;
  message: string;
  data: T;
}

export const authService = {
  async getAuthStatus(): Promise<AuthStatusResponse> {
    const res = await apiRequest<ApiResponseWrapper<AuthStatusResponse>>('/auth/status');
    return res.data;
  },

  async getCurrentUser(): Promise<AuthSession['user']> {
    const res = await apiRequest<ApiResponseWrapper<{ user: AuthSession['user'] }>>('/auth/me');
    return res.data.user;
  },

  async logout(): Promise<void> {
    await apiRequest('/auth/logout', { method: 'POST' });
  },

  async login(credentials: LoginFormData): Promise<AuthSession> {
    const res = await apiRequest<ApiResponseWrapper<AuthSession>>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    return res.data;
  },

  async register(data: RegisterFormData): Promise<{ success: boolean; message: string }> {
    const res = await apiRequest<ApiResponseWrapper<{ success: boolean; message: string }>>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return res.data;
  },

  async forgotPassword(data: ForgotPasswordFormData): Promise<{ success: boolean; message: string }> {
    const res = await apiRequest<ApiResponseWrapper<{ success: boolean; message: string }>>('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return res.data;
  },

  async requestDemoSession(): Promise<AuthSession> {
    const res = await apiRequest<ApiResponseWrapper<AuthSession>>('/auth/demo-session', {
      method: 'POST',
    });
    return res.data;
  },
};
