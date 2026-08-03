import { Global, Module } from '@nestjs/common';
import { ConfigModule as NestConfigModule } from '@nestjs/config';
import { backendEnvSchema } from '@tanvion/validation';
import { ConfigService } from './config.service';

/**
 * Tanvion.net — Global Configuration Module
 *
 * Loads and validates environment variables using the shared Zod schema
 * from `@tanvion/validation`. Fails fast on invalid/missing env vars.
 */
@Global()
@Module({
  imports: [
    NestConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      expandVariables: true,
      envFilePath: ['.env.local', '.env'],
      validate: (config: Record<string, unknown>) => {
        const parsed = backendEnvSchema.safeParse(config);
        if (!parsed.success) {
          const issues = parsed.error.issues
            .map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`)
            .join('\n');
          throw new Error(`Invalid environment configuration:\n${issues}`);
        }
        return parsed.data;
      },
    }),
  ],
  providers: [ConfigService],
  exports: [ConfigService],
})
export class ConfigModule {}