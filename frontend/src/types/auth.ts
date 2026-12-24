export interface User {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
  plan?: string;
  avatarUrl?: string;
}

export interface AuthSession {
  token?: string;
  user: User;
  isDemo?: boolean;
  expiresIn?: string;
}

export interface AuthStatusResponse {
  database: {
    type: string;
    configured: boolean;
    connected: boolean;
    urlPreview: string;
    message: string;
  };
  googleOAuth: {
    configured: boolean;
    clientIdConfigured: boolean;
    clientSecretConfigured: boolean;
  };
  jwt: {
    configured: boolean;
    expiresIn: string;
  };
  demoModeAvailable: boolean;
}

export interface ApiErrorResponse {
  success: boolean;
  message: string;
  requiresSetup?: boolean;
  meta?: Record<string, unknown>;
  errors?: Array<{ path: string; message: string }>;
}
