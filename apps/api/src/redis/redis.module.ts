import { Module, Global } from '@nestjs/common';
import { RedisService } from './redis.service';

/**
 * Tanvion.net — Redis Module
 *
 * Provides Redis client globally for caching, sessions, and BullMQ.
 * In Phase 07 this will be expanded with cache managers and pub/sub.
 */
@Global()
@Module({
  providers: [RedisService],
  exports: [RedisService],
})
export class RedisModule {}