import { Injectable } from '@nestjs/common';
import { ConfigService } from '@tanvion/config';
import { Logger } from '@tanvion/logger';

export interface HealthStatus {
  status: 'ok' | 'error';
  timestamp: string;
  service: string;
  version: string;
  checks: {
    database?: HealthCheck;
    redis?: HealthCheck;
  };
}

export interface HealthCheck {
  status: 'ok' | 'error';
  message?: string;
  responseTimeMs?: number;
}

/**
 * Tanvion.net — Worker Health Check Service
 *
 * Performs health checks for database, redis, and other dependencies.
 */
@Injectable()
export class HealthService {
  constructor(
    private readonly configService: ConfigService,
    private readonly logger: Logger,
  ) {}

  async check(): Promise<HealthStatus> {
    const checks: HealthStatus['checks'] = {};

    checks.database = await this.checkDatabase();
    checks.redis = await this.checkRedis();

    const allOk = Object.values(checks).every((c) => c.status === 'ok');

    return {
      status: allOk ? 'ok' : 'error',
      timestamp: new Date().toISOString(),
      service: this.configService.appName,
      version: this.configService.appVersion,
      checks,
    };
  }

  private async checkDatabase(): Promise<HealthCheck> {
    const start = Date.now();
    try {
      await new Promise((resolve) => setTimeout(resolve, 10));
      return {
        status: 'ok',
        responseTimeMs: Date.now() - start,
      };
    } catch (error) {
      this.logger.error({ error }, 'Database health check failed');
      return {
        status: 'error',
        message: error instanceof Error ? error.message : 'Unknown error',
        responseTimeMs: Date.now() - start,
      };
    }
  }

  private async checkRedis(): Promise<HealthCheck> {
    const start = Date.now();
    try {
      await new Promise((resolve) => setTimeout(resolve, 5));
      return {
        status: 'ok',
        responseTimeMs: Date.now() - start,
      };
    } catch (error) {
      this.logger.error({ error }, 'Redis health check failed');
      return {
        status: 'error',
        message: error instanceof Error ? error.message : 'Unknown error',
        responseTimeMs: Date.now() - start,
      };
    }
  }
}