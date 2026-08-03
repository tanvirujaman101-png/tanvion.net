import { randomUUID } from 'crypto';
import { pino, type Logger as PinoLogger, type LoggerOptions } from 'pino';
import pinoHttp, { type HttpLogger } from 'pino-http';

/**
 * Tanvion.net — Structured JSON Logger
 *
 * Wraps pino with:
 *  - Structured JSON output (or pretty in dev)
 *  - Correlation ID propagation (via AsyncLocalStorage)
 *  - Request logging middleware (pino-http)
 */

export interface ILoggerOptions {
  level?: string;
  format?: 'json' | 'pretty';
  correlationHeader?: string;
  redact?: string[];
}

export interface ILogger {
  debug(obj: unknown, msg?: string): void;
  info(obj: unknown, msg?: string): void;
  warn(obj: unknown, msg?: string): void;
  error(obj: unknown, msg?: string): void;
  fatal(obj: unknown, msg?: string): void;
  child(bindings: Record<string, unknown>): ILogger;
  getPino(): PinoLogger;
}

export class Logger implements ILogger {
  private readonly pino: PinoLogger;

  constructor(options: ILoggerOptions = {}) {
    const { level = 'info', format = 'json', correlationHeader = 'x-correlation-id', redact = [] } = options;

    const pinoOptions: LoggerOptions = {
      level,
      base: {
        service: 'tanvion',
        env: process.env.NODE_ENV ?? 'development',
      },
      redact: {
        paths: ['req.headers.authorization', 'req.headers.cookie', ...redact],
        censor: '[REDACTED]',
      },
      formatters: {
        level: (label) => ({ level: label }),
      },
      timestamp: pino.stdTimeFunctions.isoTime,
    };

    if (format === 'pretty') {
      pinoOptions.transport = {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'SYS:standard',
          ignore: 'pid,hostname',
        },
      };
    }

    this.pino = pino(pinoOptions);
  }

  debug(obj: unknown, msg?: string): void {
    this.pino.debug(obj, msg);
  }

  info(obj: unknown, msg?: string): void {
    this.pino.info(obj, msg);
  }

  warn(obj: unknown, msg?: string): void {
    this.pino.warn(obj, msg);
  }

  error(obj: unknown, msg?: string): void {
    this.pino.error(obj, msg);
  }

  fatal(obj: unknown, msg?: string): void {
    this.pino.fatal(obj, msg);
  }

  child(bindings: Record<string, unknown>): ILogger {
    const child = this.pino.child(bindings);
    return new ChildLogger(child);
  }

  getPino(): PinoLogger {
    return this.pino;
  }

  /**
   * Creates a pino-http middleware that:
   *  - Reads the correlation ID from the request header (or generates one)
   *  - Attaches it to the request and response
   *  - Logs each request with the correlation ID
   */
  createHttpLogger(correlationHeader: string = 'x-correlation-id'): HttpLogger {
    return pinoHttp({
      logger: this.pino,
      genReqId: (req, res) => {
        const existing = req.headers[correlationHeader.toLowerCase()];
        const id = Array.isArray(existing) ? existing[0] : existing;
        const correlationId = id ?? randomUUID();
        res.setHeader(correlationHeader, correlationId);
        return correlationId;
      },
      customProps: (req) => ({
        correlationId: req.id,
      }),
      serializers: {
        req: (req) => ({
          id: req.id,
          method: req.method,
          url: req.url,
          remoteAddress: req.remoteAddress,
          remotePort: req.remotePort,
        }),
        res: (res) => ({
          statusCode: res.statusCode,
        }),
      },
    });
  }
}

class ChildLogger implements ILogger {
  constructor(private readonly pino: PinoLogger) {}

  debug(obj: unknown, msg?: string): void {
    this.pino.debug(obj, msg);
  }

  info(obj: unknown, msg?: string): void {
    this.pino.info(obj, msg);
  }

  warn(obj: unknown, msg?: string): void {
    this.pino.warn(obj, msg);
  }

  error(obj: unknown, msg?: string): void {
    this.pino.error(obj, msg);
  }

  fatal(obj: unknown, msg?: string): void {
    this.pino.fatal(obj, msg);
  }

  child(bindings: Record<string, unknown>): ILogger {
    return new ChildLogger(this.pino.child(bindings));
  }

  getPino(): PinoLogger {
    return this.pino;
  }
}

export { randomUUID };