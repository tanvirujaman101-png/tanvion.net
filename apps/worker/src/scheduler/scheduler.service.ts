import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { ConfigService } from '@tanvion/config';

/**
 * Tanvion.net — Scheduler Service
 *
 * Provides cron/scheduled task infrastructure.
 * In Phase 07 this will be expanded with all scheduled jobs.
 */
@Injectable()
export class SchedulerService {
  constructor(
    private readonly configService: ConfigService,
    private readonly logger: Logger,
  ) {}

  @Cron('0 0 * * *', {
    name: 'daily-midnight-job',
    timeZone: 'Asia/Dhaka',
  })
  async handleDailyMidnightJob() {
    this.logger.log('Running daily midnight job');
    // Phase 07: implement actual scheduled jobs
  }

  @Cron('*/5 * * * *', {
    name: 'every-5-minutes-job',
    timeZone: 'Asia/Dhaka',
  })
  async handleEvery5MinutesJob() {
    this.logger.debug('Running every 5 minutes job');
    // Phase 07: implement actual scheduled jobs
  }
}