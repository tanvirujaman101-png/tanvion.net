import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { Logger } from '@tanvion/logger';

/**
 * Tanvion.net — Prisma Service
 *
 * Wraps the PrismaClient with logging and lifecycle hooks.
 * In Phase 07 this will be extended with query logging, transactions,
 * and PostGIS helpers.
 */
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor(private readonly logger: Logger) {
    super({
      log: [
        { level: 'query', emit: 'event' },
        { level: 'error', emit: 'event' },
        { level: 'warn', emit: 'event' },
      ],
    });
  }

  async onModuleInit() {
    await this.$connect();
    this.logger.info('Prisma connected to database');

    // Query logging (Phase 07 will add slow query detection)
    this.$on('query', (e) => {
      this.logger.debug({
        query: e.query,
        duration: e.duration,
      }, 'Prisma query');
    });

    this.$on('error', (e) => {
      this.logger.error({ error: e }, 'Prisma error');
    });

    this.$on('warn', (e) => {
      this.logger.warn({ warn: e }, 'Prisma warning');
    });
  }

  async onModuleDestroy() {
    await this.$disconnect();
    this.logger.info('Prisma disconnected from database');
  }

  /**
   * Helper for transactions
   * In Phase 07 this will be used by repositories
   */
  async transaction<T>(fn: (tx: PrismaService) => Promise<T>): Promise<T> {
    return this.$transaction(fn.bind(this));
  }
}