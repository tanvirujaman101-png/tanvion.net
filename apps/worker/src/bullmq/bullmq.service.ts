import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@tanvion/config';
import { Logger } from '@tanvion/logger';
import { Queue } from 'bullmq';

export interface QueueConfig {
  name: string;
  defaultJobOptions?: {
    attempts?: number;
    backoff?: {
      type: 'exponential' | 'linear';
      delay: number;
    };
    removeOnComplete?: boolean | number;
    removeOnFail?: boolean | number;
  };
}

/**
 * Tanvion.net — BullMQ Service
 *
 * Provides queue infrastructure for background jobs.
 * In Phase 07 this will be expanded with all queue processors.
 */
@Injectable()
export class BullMQService implements OnModuleInit, OnModuleDestroy {
  private readonly queues: Map<string, Queue> = new Map();

  constructor(
    private readonly configService: ConfigService,
    private readonly logger: Logger,
  ) {}

  async onModuleInit() {
    this.logger.info('BullMQ service initialized');
  }

  async onModuleDestroy() {
    for (const queue of this.queues.values()) {
      await queue.close();
    }
    this.logger.info('BullMQ service destroyed');
  }

  getQueue(name: string): Queue | undefined {
    return this.queues.get(name);
  }

  async addJob<T = unknown>(queueName: string, jobName: string, data: T, options?: unknown): Promise<unknown> {
    const queue = this.getQueue(queueName);
    if (!queue) {
      throw new Error(`Queue ${queueName} not found`);
    }
    this.logger.debug({ queueName, jobName }, 'Adding job to queue');
    return queue.add(jobName, data, options);
  }
}