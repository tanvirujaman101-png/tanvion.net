import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@tanvion/config';
import { Logger } from '@tanvion/logger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: false,
  });

  const configService = app.get(ConfigService);
  const logger = app.get(Logger);

  const port = configService.get<number>('WORKER_PORT') || 3100;
  await app.listen(port);

  logger.info({ port, env: configService.nodeEnv }, 'Tanvion Worker started');
}

bootstrap().catch((error) => {
  console.error('Failed to start Tanvion Worker:', error);
  process.exit(1);
});