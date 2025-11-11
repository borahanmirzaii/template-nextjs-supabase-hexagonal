/**
 * Result Type for Error Handling
 * Implements Railway Oriented Programming pattern
 * Replaces exceptions in the domain layer
 */

export type Result<T, E = Error> = Success<T> | Failure<E>

export class Success<T> {
  readonly isSuccess = true
  readonly isFailure = false

  constructor(readonly value: T) {}

  static create<T>(value: T): Success<T> {
    return new Success(value)
  }
}

export class Failure<E> {
  readonly isSuccess = false
  readonly isFailure = true

  constructor(readonly error: E) {}

  static create<E>(error: E): Failure<E> {
    return new Failure(error)
  }
}

/**
 * Helper functions for working with Result types
 */
export const Result = {
  ok<T>(value: T): Result<T> {
    return Success.create(value)
  },

  fail<E>(error: E): Result<never, E> {
    return Failure.create(error)
  },

  isSuccess<T, E>(result: Result<T, E>): result is Success<T> {
    return result.isSuccess
  },

  isFailure<T, E>(result: Result<T, E>): result is Failure<E> {
    return result.isFailure
  },
}
