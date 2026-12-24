import React, { useEffect, useState } from 'react';
import type { User, AuthStatusResponse } from '../types/auth';
import { authService } from '../services/authService';
import type { LoginFormData, RegisterFormData } from '../schemas/auth';
import { AuthContext, type AuthContextType } from './authContextDef';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authStatus, setAuthStatus] = useState<AuthStatusResponse | null>(null);

  const refreshStatus = async () => {
    try {
      const status = await authService.getAuthStatus();
      setAuthStatus(status);
    } catch {
      setAuthStatus(null);
    }
  };

  useEffect(() => {
    let active = true;
    Promise.allSettled([authService.getAuthStatus(), authService.getCurrentUser()])
      .then(([statusResult, userResult]) => {
        if (!active) return;
        if (statusResult.status === 'fulfilled') setAuthStatus(statusResult.value);
        if (userResult.status === 'fulfilled') setUser(userResult.value);
        setIsLoading(false);
      });
    return () => { active = false; };
  }, []);

  const login = async (credentials: LoginFormData) => {
    setIsLoading(true);
    try {
      const session = await authService.login(credentials);
      setUser(session.user);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterFormData) => {
    setIsLoading(true);
    try {
      return await authService.register(data);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    void authService.logout();
  };

  const value: AuthContextType = {
    user,
    token: null,
    isAuthenticated: Boolean(user),
    isDemo: false,
    isLoading,
    authStatus,
    login,
    register,
    loginAsDemo: async () => { throw new Error('Demo sessions are disabled.'); },
    logout,
    refreshStatus,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
