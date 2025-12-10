import pino from 'pino';
import type { LogContext } from '../../../shared/types/index.js';
import { config } from '../config/index.js';

/**
 * Create logger instance with pretty printing in development
 */
export const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport:
    config.server.env === 'development'
      ? {
          target: 'pino-pretty',
          options: {
            colorize: true,
            translateTime: 'HH:MM:ss Z',
            ignore: 'pid,hostname',
          },
        }
      : undefined,
});

/**
 * Create a child logger with context
 */
export function createLogger(context: LogContext) {
  return logger.child(context);
}

/**
 * Log helper functions with context
 */
export const log = {
  info: (message: string, context?: LogContext) => {
    if (context) {
      logger.child(context).info(message);
    } else {
      logger.info(message);
    }
  },

  error: (message: string, error?: Error | unknown, context?: LogContext) => {
    if (context) {
      logger.child(context).error({ err: error }, message);
    } else {
      logger.error({ err: error }, message);
    }
  },

  warn: (message: string, context?: LogContext) => {
    if (context) {
      logger.child(context).warn(message);
    } else {
      logger.warn(message);
    }
  },

  debug: (message: string, context?: LogContext) => {
    if (context) {
      logger.child(context).debug(message);
    } else {
      logger.debug(message);
    }
  },
};
