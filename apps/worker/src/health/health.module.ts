import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';

/**
 * Tanvion.net — Worker Health Check Module
 *
 * Exposes /health, /health/db, /health/redis endpoints for monitoring.
 */
@Module({
  controllers: [HealthController],
  providers: [HealthService],
  exports: [HealthService],
})
export class HealthModule {}