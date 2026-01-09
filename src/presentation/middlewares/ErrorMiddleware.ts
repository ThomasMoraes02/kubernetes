import { Request, Response, NextFunction } from 'express';
import { Logger } from '../../infrastructure/logging/Logger';

export class ErrorMiddleware {
  static handle(err: Error, req: Request, res: Response, _next: NextFunction): void {
    Logger.error('Unhandled error', err, {
      method: req.method,
      path: req.path,
      ip: req.ip,
    });

    res.status(500).json({
      error: 'Internal Server Error',
      message: err.message,
      timestamp: new Date().toISOString(),
    });
  }
}
