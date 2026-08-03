import { Module } from '@nestjs/common';
import { SchedulerService } from './scheduler.service';

/**
 * Tanvion.net — Scheduler Module
 *
 * Provides cron/scheduled task infrastructure.
 * In Phase 07 this will be expanded with all scheduled jobs:
 *  - Invoice generation
 *  - Payment reminders
 *  - Report generation
 *  - Data aggregation
 *  - Health checks
 */
@Module({
  providers: [SchedulerService],
  exports: [SchedulerService],
})
export class SchedulerModule {}