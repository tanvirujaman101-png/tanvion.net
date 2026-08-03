import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Redis } from 'ioredis';
import { ConfigService } from '@tanvion/config';
import { Logger } from '@tanvion/logger';

/**
 * Tanvion.net — Redis Service
 *
 * Provides a Redis client for caching, sessions, and BullMQ.
 * In Phase 07 this will be expanded with cache managers and pub/sub.
 */
@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private readonly client: Redis;

  constructor(
    private readonly configService: ConfigService,
    private readonly logger: Logger,
  ) {
    this.client = new Redis({
      host: configService.get<string>('REDIS_HOST'),
      port: configService.get<number>('REDIS_PORT'),
      password: configService.get<string>('REDIS_PASSWORD') || undefined,
      db: configService.get<number>('REDIS_DB'),
    });
  }

  async onModuleInit() {
    try {
      await this.client.ping();
      this.logger.info('Redis connected');
    } catch (error) {
      this.logger.error({ error }, 'Redis connection failed');
      throw error;
    }
  }

  async onModuleDestroy() {
    await this.client.quit();
    this.logger.info('Redis disconnected');
  }

  getClient(): Redis {
    return this.client;
  }

  async get(key: string): Promise<string | null> {
    return this.client.get(key);
  }

  async set(key: string, value: string, ttlSeconds?: number): Promise<void> {
    if (ttlSeconds) {
      await this.client.setex(key, ttlSeconds, value);
    } else {
      await this.client.set(key, value);
    }
  }

  async del(key: string): Promise<void> {
    await this.client.del(key);
  }

  async exists(key: string): Promise<boolean> {
    return (await this.client.exists(key)) === 1;
  }
}