export interface LoggerPort {
  log(message: string | object, context?: string): void;
  error(message: string | object, trace?: string, context?: string): void;
  warn(message: string | object, context?: string): void;
  debug(message: string | object, context?: string): void;
  verbose(message: string | object, context?: string): void;
}
