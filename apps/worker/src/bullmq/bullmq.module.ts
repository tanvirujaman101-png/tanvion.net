import { Module } from '@nestjs/common';
import { BullMQService } from './bullmq.service';

/**
 * Tanvion.net — BullMQ Module
 *
 * Provides queue infrastructure for background jobs.
 * In Phase 07 this will be expanded with all queue processors:
 *  - Email queue
 *  - SMS queue
 *  - Invoice generation
 *  - Report generation
 *  - Fiber cut notifications
 *  - Data sync
 */
@Module({
  providers: [BullMQService],
  exports: [BullMQService],
})
export class BullMQModule {}