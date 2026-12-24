import type { NextFunction, Request, Response } from 'express';
import { env } from '../config/env.js';
import { authService } from '../services/authService.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { SESSION_COOKIE } from '../config/auth.js';

function setSessionCookie(res: Response, token: string, rememberMe: boolean): void {
  res.cookie(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: rememberMe ? 30 * 24 * 60 * 60 * 1000 : undefined,
  });
}

export class AuthController {
  public getAuthStatus(_req: Request, res: Response, next: NextFunction): void {
    try {
      sendSuccess(res, authService.getStatus(), 'SiteLens AI auth provider status');
    } catch (error) {
      next(error);
    }
  }

  public async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await authService.login(req.body);
      setSessionCookie(res, result.token, Boolean(req.body.rememberMe));
      sendSuccess(res, { user: result.user }, 'Authentication successful');
    } catch (error) {
      if (error instanceof Error && error.message === 'Invalid email or password') {
        res.status(401).json({ success: false, message: 'Invalid email or password' });
        return;
      }
      next(error);
    }
  }

  public async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = await authService.register(req.body);
      sendSuccess(res, { user }, 'Account created successfully', 201);
    } catch (error) {
      if (error instanceof Error && error.message === 'Unable to create account with those details') {
        res.status(409).json({ success: false, message: error.message });
        return;
      }
      next(error);
    }
  }

  public async forgotPassword(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await authService.forgotPassword(req.body);
      sendSuccess(res, result, result.message);
    } catch (error) {
      next(error);
    }
  }

  public logout(_req: Request, res: Response): void {
    res.clearCookie(SESSION_COOKIE, { httpOnly: true, secure: env.NODE_ENV === 'production', sameSite: 'lax', path: '/' });
    sendSuccess(res, undefined, 'Signed out successfully');
  }

  public me(req: Request, res: Response): void {
    sendSuccess(res, { user: req.user }, 'Authenticated user');
  }
}

export const authController = new AuthController();
