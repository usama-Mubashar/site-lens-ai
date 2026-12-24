import { createContext } from 'react';
import type { User, AuthStatusResponse } from '../types/auth';
import type { LoginFormData, RegisterFormData } from '../schemas/auth';

export interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isDemo: boolean;
  isLoading: boolean;
  authStatus: AuthStatusResponse | null;
  login: (credentials: LoginFormData) => Promise<void>;
  register: (data: RegisterFormData) => Promise<{ success: boolean; message: string }>;
  loginAsDemo: () => Promise<void>;
  logout: () => void;
  refreshStatus: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
