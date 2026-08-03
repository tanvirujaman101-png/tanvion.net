import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { Logger } from '@tanvion/logger';

/**
 * Tanvion.net — Logger Middleware
 *
 * Additional request/response logging beyond pino-http.
 * In Phase 07 this will include user context, correlation ID propagation,
 * and performance metrics.
 */
@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  constructor(private readonly logger: Logger) {}

  use(req: Request, res: Response, next: NextFunction) {
    const start = Date.now();
    const correlationId = req.headers['x-correlation-id'] || 'unknown';

    res.on('finish', () => {
      const duration = Date.now() - start;
      this.logger.info({
        correlationId,
        method: req.method,
        url: req.url,
        statusCode: res.statusCode,
        duration,
        userAgent: req.headers['user-agent'],
        ip: req.ip,
      }, 'HTTP request completed');
    });

    next();
  }
}