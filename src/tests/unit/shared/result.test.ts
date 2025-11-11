/**
 * Unit Tests for Result Type
 * Demonstrates TDD approach and Railway Oriented Programming
 */

import { Result, Success, Failure } from '@/shared/types/result.type'

describe('Result Type', () => {
  describe('Success', () => {
    it('should_CreateSuccessResult_When_ValueProvided', () => {
      const value = 'test-value'
      const result = Result.ok(value)

      expect(Result.isSuccess(result)).toBe(true)
      expect(Result.isFailure(result)).toBe(false)
      expect((result as Success<string>).value).toBe(value)
    })

    it('should_HaveSuccessFlags_When_SuccessCreated', () => {
      const result = Success.create(42)

      expect(result.isSuccess).toBe(true)
      expect(result.isFailure).toBe(false)
    })
  })

  describe('Failure', () => {
    it('should_CreateFailureResult_When_ErrorProvided', () => {
      const error = new Error('test-error')
      const result = Result.fail(error)

      expect(Result.isFailure(result)).toBe(true)
      expect(Result.isSuccess(result)).toBe(false)
      expect((result as Failure<Error>).error).toBe(error)
    })

    it('should_HaveFailureFlags_When_FailureCreated', () => {
      const error = 'error-message'
      const result = Failure.create(error)

      expect(result.isFailure).toBe(true)
      expect(result.isSuccess).toBe(false)
    })
  })

  describe('Type Guards', () => {
    it('should_IdentifySuccess_When_ResultIsSuccess', () => {
      const result = Result.ok('value')

      if (Result.isSuccess(result)) {
        // TypeScript should narrow the type here
        expect(result.value).toBe('value')
      } else {
        fail('Expected success result')
      }
    })

    it('should_IdentifyFailure_When_ResultIsFailure', () => {
      const error = new Error('test')
      const result = Result.fail(error)

      if (Result.isFailure(result)) {
        // TypeScript should narrow the type here
        expect(result.error).toBe(error)
      } else {
        fail('Expected failure result')
      }
    })
  })
})
