/**
 * Logger Utility
 * Structured logging for the application
 */

type LogLevel = 'info' | 'warn' | 'error' | 'debug'

interface LogEntry {
  level: LogLevel
  message: string
  timestamp: string
  context?: Record<string, unknown>
  correlationId?: string
}

class Logger {
  private correlationId?: string

  setCorrelationId(id: string): void {
    this.correlationId = id
  }

  private log(level: LogLevel, message: string, context?: Record<string, unknown>): void {
    const entry: LogEntry = {
      level,
      message,
      timestamp: new Date().toISOString(),
      context,
      correlationId: this.correlationId,
    }

    if (process.env.NODE_ENV === 'production') {
      // In production, use structured JSON logging
      console.log(JSON.stringify(entry))
    } else {
      // In development, use readable console output
      const prefix = `[${entry.timestamp}] [${level.toUpperCase()}]`
      const msg = entry.correlationId
        ? `${prefix} [${entry.correlationId}] ${message}`
        : `${prefix} ${message}`

      switch (level) {
        case 'error':
          console.error(msg, context)
          break
        case 'warn':
          console.warn(msg, context)
          break
        case 'debug':
          console.log(msg, context)
          break
        default:
          console.log(msg, context)
      }
    }
  }

  info(message: string, context?: Record<string, unknown>): void {
    this.log('info', message, context)
  }

  warn(message: string, context?: Record<string, unknown>): void {
    this.log('warn', message, context)
  }

  error(message: string, context?: Record<string, unknown>): void {
    this.log('error', message, context)
  }

  debug(message: string, context?: Record<string, unknown>): void {
    if (process.env.NODE_ENV !== 'production') {
      this.log('debug', message, context)
    }
  }
}

export const logger = new Logger()
