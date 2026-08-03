import { Module } from '@nestjs/common';
import { ConfigModule } from '@tanvion/config';
import { LoggerModule } from '@tanvion/logger';
import { HealthModule } from './health/health.module';
import { BullMQModule } from './bullmq/bullmq.module';
import { SchedulerModule } from './scheduler/scheduler.module';

/**
 * Tanvion.net — Worker Application Root Module
 *
 * Handles background jobs, queues, and scheduled tasks.
 * In Phase 07 this will be expanded with all queue processors.
 */
@Module({
  imports: [
    ConfigModule,
    LoggerModule,
    HealthModule,
    BullMQModule,
    SchedulerModule,
  ],
})
export class AppModule {}