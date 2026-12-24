
import { Request, Response, NextFunction } from 'express';
import { dbManager } from '../config/database.js';
import { env } from '../config/env.js';
import { sendSuccess } from '../utils/apiResponse.js';

export class HealthController {
  public getHealth(_req: Request, res: Response, next: NextFunction): void {
    try {
      const memoryUsage = process.memoryUsage();

      const healthData = {
        status: 'healthy',
        service: 'sitelens-api',
        version: '1.0.0',
        environment: env.NODE_ENV,
        uptimeSeconds: Math.floor(process.uptime()),
        timestamp: new Date().toISOString(),
        database: dbManager.getStatus(),
        memory: {
          rssMb: Math.round(memoryUsage.rss / 1024 / 1024),
          heapUsedMb: Math.round(memoryUsage.heapUsed / 1024 / 1024),
          heapTotalMb: Math.round(memoryUsage.heapTotal / 1024 / 1024),
        },
      };

      sendSuccess(res, healthData, 'SiteLens AI Backend is operational');
    } catch (error) {
      next(error);
    }
  }
}

export const healthController = new HealthController();
