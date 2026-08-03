import { Controller, Get } from '@nestjs/common';
import { HealthService } from './health.service';

/**
 * Tanvion.net — Worker Health Check Controller
 *
 * Exposes:
 *  - GET /health
 *  - GET /health/db
 *  - GET /health/redis
 */
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  async getHealth() {
    return this.healthService.check();
  }

  @Get('db')
  async getDatabaseHealth() {
    const result = await this.healthService.check();
    return {
      status: result.checks.database?.status ?? 'error',
      responseTimeMs: result.checks.database?.responseTimeMs,
    };
  }

  @Get('redis')
  async getRedisHealth() {
    const result = await this.healthService.check();
    return {
      status: result.checks.redis?.status ?? 'error',
      responseTimeMs: result.checks.redis?.responseTimeMs,
    };
  }
}