import { Injectable } from '@nestjs/common';
import { createLogger, format, transports, Logger } from 'winston';
import 'winston-daily-rotate-file';
import { LoggerPort } from './logger.port';
@Injectable()
export class LoggerService implements LoggerPort {
  private logger: Logger;

  constructor() {
    const logFormat = format.combine(
      format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
      format.errors({ stack: true }),
      format.splat(),
      format.json(),
    );

    this.logger = createLogger({
      level: 'info',
      format: logFormat,
      transports: [
        new transports.Console(),

        // Log INFO y superior en archivo diario
        new transports.DailyRotateFile({
          dirname: 'logs', // Carpeta donde se guardan logs
          filename: 'application-%DATE%.log',
          datePattern: 'YYYY-MM-DD',
          maxSize: '20m', // Tamaño máximo por archivo
          maxFiles: '15d', // Guardar logs solo por 14 días
          level: 'info',
        }),

        // Log de errores separados
        new transports.DailyRotateFile({
          dirname: 'logs',
          filename: 'errors-%DATE%.log',
          datePattern: 'YYYY-MM-DD',
          maxSize: '10m',
          maxFiles: '30d', // Los errores se guardan 30 dias
          level: 'error',
        }),
      ],
    });
  }

  log(message: string | object, context?: string) {
    this.logger.info({ message, context });
  }

  error(message: string | object, trace?: string, context?: string) {
    this.logger.error({ message, trace, context });
  }

  warn(message: string | object, context?: string) {
    this.logger.warn({ message, context });
  }

  debug(message: string | object, context?: string) {
    this.logger.debug({ message, context });
  }

  verbose(message: string | object, context?: string) {
    this.logger.verbose({ message, context });
  }
}
