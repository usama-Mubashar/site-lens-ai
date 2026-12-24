import { PrismaClient } from '@prisma/client';
import { env } from './env.js';

export interface DatabaseStatus {
  type: 'postgresql';
  configured: boolean;
  connected: boolean;
  urlPreview: string;
  message: string;
}

export const prisma = new PrismaClient({
  log: env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
});

let isConnected = false;

function sanitizedDatabaseUrl(): string {
  return env.DATABASE_URL.replace(/:\/\/([^:]+):([^@]+)@/, '://$1:****@');
}

export const dbManager = {
  async connect(): Promise<boolean> {
    if (!env.DATABASE_URL) {
      isConnected = false;
      return false;
    }

    try {
      await prisma.$connect();
      await prisma.$queryRaw`SELECT 1`;
      isConnected = true;
      return true;
    } catch (error) {
      isConnected = false;
      console.error('Database connection failed:', error);
      return false;
    }
  },

  async disconnect(): Promise<void> {
    await prisma.$disconnect();
    isConnected = false;
  },

  getStatus(): DatabaseStatus {
    return {
      type: 'postgresql',
      configured: Boolean(env.DATABASE_URL),
      connected: isConnected,
      urlPreview: sanitizedDatabaseUrl(),
      message: isConnected
        ? 'Connected to PostgreSQL database'
        : 'PostgreSQL database is unavailable',
    };
  },
};
