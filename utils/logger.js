/**
 * Logger Service
 * Centralized logging with different levels and environment awareness
 * Includes performance monitoring
 */

import Config from '../constants/config';
import { logError, addBreadcrumb } from './sentry';

const LOG_LEVELS = {
  ERROR: 0,
  WARN: 1,
  INFO: 2,
  DEBUG: 3,
};

class Logger {
  constructor() {
    this.level = Config.IS_PROD ? LOG_LEVELS.ERROR : LOG_LEVELS.DEBUG;
    this.enabledLevels = this._getEnabledLevels();
    this.performanceMarks = new Map();
  }

  _getEnabledLevels() {
    const levels = [];
    if (this.level >= LOG_LEVELS.ERROR) levels.push('error');
    if (this.level >= LOG_LEVELS.WARN) levels.push('warn');
    if (this.level >= LOG_LEVELS.INFO) levels.push('info');
    if (this.level >= LOG_LEVELS.DEBUG) levels.push('debug');
    return levels;
  }

  _formatMessage(level, message, context) {
    const timestamp = new Date().toISOString();
    const contextStr = context ? ` [${JSON.stringify(context)}]` : '';
    return `[${timestamp}] [${level.toUpperCase()}]${contextStr} ${message}`;
  }

  _log(level, message, context, error) {
    if (!this.enabledLevels.includes(level)) return;

    const formatted = this._formatMessage(level, message, context);

    switch (level) {
      case 'error':
        console.error(formatted, error || '');
        // Send to Sentry
        if (error) {
          logError(error, { message, ...context });
        }
        break;
      case 'warn':
        console.warn(formatted);
        addBreadcrumb(message, 'warning', 'warning', context);
        break;
      case 'info':
        console.info(formatted);
        addBreadcrumb(message, 'info', 'info', context);
        break;
      case 'debug':
        console.log(formatted);
        break;
      default:
        console.log(formatted);
    }
  }

  error(message, context, error) {
    this._log('error', message, context, error);
  }

  warn(message, context) {
    this._log('warn', message, context);
  }

  info(message, context) {
    this._log('info', message, context);
  }

  debug(message, context) {
    this._log('debug', message, context);
  }

  // Special method for API errors
  logApiError(endpoint, error, context = {}) {
    this.error(`API Error: ${endpoint}`, {
      ...context,
      endpoint,
      status: error?.status,
      message: error?.message,
    }, error);
  }

  // Special method for auth errors
  logAuthError(action, error, context = {}) {
    this.error(`Auth Error: ${action}`, {
      ...context,
      action,
      message: error?.message,
    }, error);
  }

  // Special method for navigation errors
  logNavigationError(screen, error, context = {}) {
    this.error(`Navigation Error: ${screen}`, {
      ...context,
      screen,
      message: error?.message,
    }, error);
  }

  // Performance monitoring methods
  startPerformanceMark(markName) {
    const startTime = Date.now();
    this.performanceMarks.set(markName, startTime);
    this.debug(`Performance mark started: ${markName}`);
    return startTime;
  }

  endPerformanceMark(markName, context = {}) {
    const startTime = this.performanceMarks.get(markName);
    if (!startTime) {
      this.warn(`Performance mark not found: ${markName}`);
      return null;
    }

    const endTime = Date.now();
    const duration = endTime - startTime;
    this.performanceMarks.delete(markName);

    this.info(`Performance: ${markName} took ${duration}ms`, {
      ...context,
      duration,
      markName,
    });

    // Send to analytics if duration is significant
    if (duration > 1000) {
      this.warn(`Slow operation detected: ${markName} took ${duration}ms`, {
        ...context,
        duration,
        markName,
      });
    }

    return duration;
  }

  // Measure async operation performance
  async measureAsync(operationName, asyncFn, context = {}) {
    this.startPerformanceMark(operationName);
    try {
      const result = await asyncFn();
      this.endPerformanceMark(operationName, context);
      return result;
    } catch (error) {
      this.endPerformanceMark(operationName, { ...context, error: true });
      throw error;
    }
  }

  // Log memory usage (useful for debugging)
  logMemoryUsage() {
    if (global.performance && global.performance.memory) {
      const memory = global.performance.memory;
      this.debug('Memory Usage', {
        usedJSHeapSize: `${(memory.usedJSHeapSize / 1048576).toFixed(2)} MB`,
        totalJSHeapSize: `${(memory.totalJSHeapSize / 1048576).toFixed(2)} MB`,
        jsHeapSizeLimit: `${(memory.jsHeapSizeLimit / 1048576).toFixed(2)} MB`,
      });
    }
  }
}

export default new Logger();




