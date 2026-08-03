import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';
import type { BackendEnv } from '@tanvion/validation';

/**
 * Tanvion.net — Typed Configuration Service
 *
 * Wraps NestJS ConfigService with full TypeScript typing derived from the
 * shared Zod schema. Provides typed getters for every config section.
 */
@Injectable()
export class ConfigService {
  constructor(private readonly configService: NestConfigService<BackendEnv>) {}

  get<T = string>(key: keyof BackendEnv): T {
    return this.configService.get<T>(key as string) as T;
  }

  getOrThrow<T = string>(key: keyof BackendEnv): T {
    const value = this.configService.get<T>(key as string);
    if (value === undefined || value === null) {
      throw new Error(`Configuration key "${String(key)}" is not set`);
    }
    return value;
  }

  get nodeEnv(): string {
    return this.get('NODE_ENV');
  }

  get isProduction(): boolean {
    return this.nodeEnv === 'production';
  }

  get isDevelopment(): boolean {
    return this.nodeEnv === 'development';
  }

  get isTest(): boolean {
    return this.nodeEnv === 'test';
  }

  get appName(): string {
    return this.get('APP_NAME');
  }

  get appVersion(): string {
    return this.get('APP_VERSION');
  }

  get appTimezone(): string {
    return this.get('APP_TIMEZONE');
  }

  get databaseUrl(): string {
    return this.get('DATABASE_URL');
  }

  get redisUrl(): string {
    return this.get('REDIS_URL');
  }

  get jwtSecret(): string {
    return this.get('JWT_SECRET');
  }

  get jwtExpiresIn(): string {
    return this.get('JWT_EXPIRES_IN');
  }

  get jwtRefreshSecret(): string {
    return this.get('JWT_REFRESH_SECRET');
  }

  get jwtRefreshExpiresIn(): string {
    return this.get('JWT_REFRESH_EXPIRES_IN');
  }

  get logLevel(): string {
    return this.get('LOG_LEVEL');
  }

  get logFormat(): string {
    return this.get('LOG_FORMAT');
  }

  get logCorrelationHeader(): string {
    return this.get('LOG_CORRELATION_HEADER');
  }

  get corsOrigins(): string[] {
    return this.get<string>('CORS_ORIGINS').split(',').map((o) => o.trim());
  }

  get socketCorsOrigins(): string[] {
    return this.get<string>('SOCKET_CORS_ORIGIN').split(',').map((o) => o.trim());
  }

  get realtimePollIntervalMs(): number {
    return this.get<number>('REALTIME_POLL_INTERVAL_MS');
  }

  get bullmqPrefix(): string {
    return this.get('BULLMQ_PREFIX');
  }

  get bullmqDefaultAttempts(): number {
    return this.get<number>('BULLMQ_DEFAULT_ATTEMPTS');
  }

  get bullmqDefaultBackoff(): number {
    return this.get<number>('BULLMQ_DEFAULT_BACKOFF');
  }

  get googleMapsApiKey(): string | undefined {
    return this.get<string | undefined>('GOOGLE_MAPS_API_KEY');
  }

  get defaultMapProvider(): string {
    return this.get('GOOGLE_MAPS_DEFAULT_PROVIDER');
  }

  get storageDriver(): string {
    return this.get('STORAGE_DRIVER');
  }

  get s3Bucket(): string {
    return this.get('S3_BUCKET');
  }

  get s3Region(): string {
    return this.get('S3_REGION');
  }

  get mediaUploadMaxSizeMb(): number {
    return this.get<number>('MEDIA_UPLOAD_MAX_SIZE_MB');
  }
}