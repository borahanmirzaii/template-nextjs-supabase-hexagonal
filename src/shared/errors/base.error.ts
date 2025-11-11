/**
 * Base Error Classes for Domain-Driven Design
 * All domain errors should extend these base classes
 */

export abstract class DomainError extends Error {
  constructor(
    message: string,
    public readonly code: string
  ) {
    super(message)
    this.name = this.constructor.name
    Error.captureStackTrace(this, this.constructor)
  }
}

export class ValidationError extends DomainError {
  constructor(
    message: string,
    public readonly field?: string
  ) {
    super(message, 'VALIDATION_ERROR')
  }
}

export class NotFoundError extends DomainError {
  constructor(
    message: string,
    public readonly entityId?: string
  ) {
    super(message, 'NOT_FOUND')
  }
}

export class UnauthorizedError extends DomainError {
  constructor(message: string = 'Unauthorized access') {
    super(message, 'UNAUTHORIZED')
  }
}

export class ForbiddenError extends DomainError {
  constructor(message: string = 'Forbidden access') {
    super(message, 'FORBIDDEN')
  }
}

export class ConflictError extends DomainError {
  constructor(
    message: string,
    public readonly conflictingId?: string
  ) {
    super(message, 'CONFLICT')
  }
}

export class InfrastructureError extends DomainError {
  constructor(
    message: string,
    public readonly originalError?: Error
  ) {
    super(message, 'INFRASTRUCTURE_ERROR')
  }
}
