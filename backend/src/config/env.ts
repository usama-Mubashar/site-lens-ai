
import dotenv from 'dotenv';
import path from 'path';
import { z } from 'zod';

// Load .env file from backend root
dotenv.config({
  path: path.resolve(process.cwd(), '.env'),
});

const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),

  PORT: z
    .string()
    .default('5000')
    .transform((val) => Number(val))
    .refine(
      (val) => Number.isInteger(val) && val > 0 && val < 65536,
      {
        message: 'PORT must be a valid port number (1-65535)',
      }
    ),

  FRONTEND_URL: z
    .string()
    .url()
    .default('http://localhost:5173'),

  DATABASE_URL: z
    .string()
    .min(1, 'DATABASE_URL cannot be empty')
    .default(
      'postgresql://postgres:postgres@localhost:5432/sitelens_db'
    ),

  JWT_SECRET: z
    .string()
    .min(16)
    .default('sitelens_dev_jwt_secret_change_in_production_min_32_chars'),

  JWT_EXPIRES_IN: z.string().default('7d'),

  GOOGLE_CLIENT_ID: z.string().optional().default(''),

  GOOGLE_CLIENT_SECRET: z.string().optional().default(''),

  GOOGLE_CALLBACK_URL: z
    .string()
    .url()
    .default('http://localhost:5000/api/auth/google/callback'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('Environment configuration error:');
  console.error(JSON.stringify(parsed.error.format(), null, 2));
  process.exit(1);
}

export const env = parsed.data;

if (env.NODE_ENV === 'production' && env.JWT_SECRET.includes('change_in_production')) {
  throw new Error('JWT_SECRET must be replaced before running in production.');
}
