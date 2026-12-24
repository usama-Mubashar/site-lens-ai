
import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { sendError } from '../utils/apiResponse.js';

export class AppError extends Error {
  public statusCode: number;
  public errors?: unknown;

  constructor(
    message: string,
    statusCode: number = 400,
    errors?: unknown
  ) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.errors = errors;

    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  // Handle custom application errors
  if (err instanceof AppError) {
    sendError(res, err.message, err.statusCode, err.errors);
    return;
  }

  // Handle Zod validation errors
  if (err instanceof ZodError) {
    const formatted = err.issues.map((issue) => ({
      path: issue.path.join('.'),
      message: issue.message,
    }));

    sendError(res, 'Validation failed', 422, formatted);
    return;
  }

  // Handle malformed JSON body
  if (
    'type' in err &&
    (err as { type?: string }).type === 'entity.parse.failed'
  ) {
    sendError(res, 'Malformed JSON payload provided', 400);
    return;
  }

  // Handle unexpected errors
  console.error('Unhandled server error:', err);

  sendError(
    res,
    process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message,
    500
  );
};
