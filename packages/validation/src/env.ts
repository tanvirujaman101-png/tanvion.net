import { z } from 'zod';

/**
 * Tanvion.net — Environment Variable Validation Schema
 *
 * Single source of truth for validating process.env across all apps
 * (api, web, worker, mobile). Apps pick the subset they need.
 */

const booleanFromString = z
  .enum(['true', 'false'])
  .transform((v) => v === 'true')
  .or(z.boolean());

const numberFromString = z.coerce.number();

export const appEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'staging', 'production']).default('development'),
  APP_NAME: z.string().default('tanvion'),
  APP_VERSION: z.string().default('0.1.0'),
  APP_TIMEZONE: z.string().default('Asia/Dhaka'),
  APP_LOCALE: z.string().default('bn-BD'),
});

export const databaseEnvSchema = z.object({
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  DIRECT_URL: z.string().optional(),
  POSTGIS_ENABLED: booleanFromString.default(true),
});

export const redisEnvSchema = z.object({
  REDIS_URL: z.string().min(1, 'REDIS_URL is required'),
  REDIS_HOST: z.string().default('localhost'),
  REDIS_PORT: numberFromString.default(6379),
  REDIS_PASSWORD: z.string().optional().default(''),
  REDIS_DB: numberFromString.default(0),
});

export const bullmqEnvSchema = z.object({
  BULLMQ_PREFIX: z.string().default('tanvion'),
  BULLMQ_DEFAULT_ATTEMPTS: numberFromString.default(3),
  BULLMQ_DEFAULT_BACKOFF: numberFromString.default(1000),
});

export const jwtEnvSchema = z.object({
  JWT_SECRET: z.string().min(16, 'JWT_SECRET must be at least 16 characters'),
  JWT_EXPIRES_IN: z.string().default('8h'),
  JWT_REFRESH_SECRET: z.string().min(16, 'JWT_REFRESH_SECRET must be at least 16 characters'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
  ACCESS_TOKEN_TTL: numberFromString.default(480),
  REFRESH_TOKEN_TTL: numberFromString.default(10080),
});

export const passwordPolicyEnvSchema = z.object({
  PASSWORD_MIN_LENGTH: numberFromString.default(8),
  PASSWORD_MAX_ATTEMPTS: numberFromString.default(5),
  PASSWORD_LOCKOUT_MINUTES: numberFromString.default(15),
});

export const socketEnvSchema = z.object({
  SOCKET_CORS_ORIGIN: z.string().default('http://localhost:4200,http://localhost:8081'),
  SOCKET_PING_INTERVAL: numberFromString.default(5000),
  SOCKET_PING_TIMEOUT: numberFromString.default(10000),
  REALTIME_POLL_INTERVAL_MS: numberFromString.default(5000),
});

export const loggingEnvSchema = z.object({
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error', 'fatal']).default('info'),
  LOG_FORMAT: z.enum(['json', 'pretty']).default('json'),
  LOG_ENABLE_CONSOLE: booleanFromString.default(true),
  LOG_CORRELATION_HEADER: z.string().default('x-correlation-id'),
});

export const smtpEnvSchema = z.object({
  SMTP_HOST: z.string().default('smtp.example.com'),
  SMTP_PORT: numberFromString.default(587),
  SMTP_SECURE: booleanFromString.default(false),
  SMTP_USER: z.string().optional(),
  SMTP_PASSWORD: z.string().optional(),
  SMTP_FROM: z.string().email().default('no-reply@tanvion.net'),
});

export const smsEnvSchema = z.object({
  SMS_GATEWAY_PROVIDER: z.string().default('bulksmsbd'),
  SMS_GATEWAY_API_URL: z.string().url().default('https://api.bulksmsbd.net'),
  SMS_GATEWAY_API_KEY: z.string().optional(),
});

export const paymentEnvSchema = z.object({
  PAYMENT_GATEWAY: z.string().default('sslcommerz'),
  PAYMENT_GATEWAY_SANDBOX: booleanFromString.default(true),
  PAYMENT_GATEWAY_STORE_ID: z.string().optional(),
  PAYMENT_GATEWAY_STORE_PASSWORD: z.string().optional(),
});

export const mikrotikEnvSchema = z.object({
  MIKROTIK_DEFAULT_PORT: numberFromString.default(8728),
  MIKROTIK_DEFAULT_API_SSL: booleanFromString.default(false),
});

export const snmpEnvSchema = z.object({
  SNMP_DEFAULT_COMMUNITY: z.string().default('public'),
  SNMP_DEFAULT_PORT: numberFromString.default(161),
});

export const mapsEnvSchema = z.object({
  GOOGLE_MAPS_API_KEY: z.string().optional(),
  GOOGLE_MAPS_DEFAULT_PROVIDER: z.enum(['leaflet-osm', 'google-maps']).default('leaflet-osm'),
});

export const storageEnvSchema = z.object({
  STORAGE_DRIVER: z.enum(['s3', 'local']).default('s3'),
  S3_ENDPOINT: z.string().optional(),
  S3_REGION: z.string().default('ap-southeast-1'),
  S3_BUCKET: z.string().default('tanvion-media'),
  S3_ACCESS_KEY: z.string().optional(),
  S3_SECRET_KEY: z.string().optional(),
  MEDIA_UPLOAD_MAX_SIZE_MB: numberFromString.default(20),
});

export const corsEnvSchema = z.object({
  CORS_ORIGINS: z.string().default('http://localhost:4200,http://localhost:8081'),
});

export const webEnvSchema = z.object({
  NEXT_PUBLIC_API_URL: z.string().url().default('http://localhost:3000'),
  NEXT_PUBLIC_WS_URL: z.string().url().default('http://localhost:3000'),
  NEXT_PUBLIC_SOCKET_PATH: z.string().default('/socket.io'),
  NEXTAUTH_URL: z.string().url().default('http://localhost:4200'),
  NEXTAUTH_SECRET: z.string().min(16, 'NEXTAUTH_SECRET must be at least 16 characters'),
});

/**
 * Combined schema for the API/Worker backend apps.
 */
export const backendEnvSchema = appEnvSchema
  .merge(databaseEnvSchema)
  .merge(redisEnvSchema)
  .merge(bullmqEnvSchema)
  .merge(jwtEnvSchema)
  .merge(passwordPolicyEnvSchema)
  .merge(socketEnvSchema)
  .merge(loggingEnvSchema)
  .merge(smtpEnvSchema)
  .merge(smsEnvSchema)
  .merge(paymentEnvSchema)
  .merge(mikrotikEnvSchema)
  .merge(snmpEnvSchema)
  .merge(mapsEnvSchema)
  .merge(storageEnvSchema)
  .merge(corsEnvSchema);

export type BackendEnv = z.infer<typeof backendEnvSchema>;
export type AppEnv = z.infer<typeof appEnvSchema>;
export type DatabaseEnv = z.infer<typeof databaseEnvSchema>;
export type RedisEnv = z.infer<typeof redisEnvSchema>;
export type JwtEnv = z.infer<typeof jwtEnvSchema>;
export type WebEnv = z.infer<typeof webEnvSchema>;