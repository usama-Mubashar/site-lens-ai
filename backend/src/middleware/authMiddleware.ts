
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError } from './errorHandler.js';
import { SESSION_COOKIE } from '../config/auth.js';

export interface AuthenticatedUser {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN';
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

export const requireAuth = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers.authorization;
  const cookieToken = req.cookies?.[SESSION_COOKIE] as string | undefined;

  const token = authHeader?.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : cookieToken;

  if (!token) {
    return next(
      new AppError(
        'Authentication required. Missing or invalid Bearer token.',
        401
      )
    );
  }

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);

    if (
      typeof decoded === 'string' ||
      !decoded.sub ||
      typeof decoded.email !== 'string' ||
      typeof decoded.name !== 'string' ||
      (decoded.role !== 'USER' && decoded.role !== 'ADMIN')
    ) {
      return next(new AppError('Invalid authentication token.', 401));
    }

    req.user = {
      id: decoded.sub,
      email: decoded.email,
      name: decoded.name,
      role: decoded.role,
    };

    next();
  } catch {
    next(
      new AppError(
        'Invalid or expired authentication token.',
        401
      )
    );
  }
};
