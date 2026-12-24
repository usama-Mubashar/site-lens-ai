import type { NextFunction, Request, Response } from 'express';
import { env } from '../config/env.js';
import { AppError } from './errorHandler.js';

const attempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 5 * 60 * 1000;
const MAX_ATTEMPTS = 10;

export function protectAuthRequests(req: Request, _res: Response, next: NextFunction): void {
  const origin = req.get('origin');
  if (origin && origin !== env.FRONTEND_URL && origin !== 'http://localhost:5173' && origin !== 'http://127.0.0.1:5173') {
    next(new AppError('Request origin is not allowed.', 403));
    return;
  }

  const key = `${req.ip}:${String(req.body?.email ?? '').toLowerCase()}`;
  const now = Date.now();
  const current = attempts.get(key);
  if (!current || current.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    next();
    return;
  }

  if (current.count >= MAX_ATTEMPTS) {
    next(new AppError('Too many attempts. Try again in 5 minutes.', 429));
    return;
  }

  current.count += 1;
  next();
}
