import { Global, Module } from '@nestjs/common';
import { Logger } from './logger';

/**
 * Tanvion.net — Global Logger Module
 *
 * Provides a singleton `Logger` instance (pino-based) across the app.
 * Configuration is read from environment variables at construction time.
 */
@Global()
@Module({
  providers: [
    {
      provide: Logger,
      useFactory: () =>
        new Logger({
          level: process.env.LOG_LEVEL ?? 'info',
          format: (process.env.LOG_FORMAT as 'json' | 'pretty') ?? 'json',
          correlationHeader: process.env.LOG_CORRELATION_HEADER ?? 'x-correlation-id',
        }),
    },
  ],
  exports: [Logger],
})
export class LoggerModule {}