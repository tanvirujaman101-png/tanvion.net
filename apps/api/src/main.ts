import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@tanvion/config';
import { Logger } from '@tanvion/logger';
import { LoggerMiddleware } from './common/middleware/logger.middleware';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: false, // We use pino-based logger instead
  });

  const configService = app.get(ConfigService);
  const logger = app.get(Logger);

  // Global prefix
  app.setGlobalPrefix('api/v1');

  // CORS
  app.enableCors({
    origin: configService.corsOrigins,
    credentials: true,
  });

  // Logger middleware
  app.use(logger.createHttpLogger(configService.logCorrelationHeader));

  // Global exception filter (placeholder for Phase 07)
  // app.useGlobalFilters(new GlobalExceptionFilter(logger));

  const port = configService.get<number>('API_PORT') || 3000;
  await app.listen(port);

  logger.info({ port, env: configService.nodeEnv }, 'Tanvion API started');
}

bootstrap().catch((error) => {
  console.error('Failed to start Tanvion API:', error);
  process.exit(1);
});