/**
 * Unit Tests for Dependency Injection Container
 */

import { Container } from '@/infrastructure/di/container'

describe('Container', () => {
  let container: Container

  beforeEach(() => {
    container = new Container()
  })

  afterEach(() => {
    container.clear()
  })

  describe('registerSingleton', () => {
    it('should_RegisterAndResolveService_When_SingletonRegistered', () => {
      const service = { name: 'test-service' }
      container.registerSingleton('TestService', service)

      const resolved = container.resolve<typeof service>('TestService')

      expect(resolved).toBe(service)
    })

    it('should_ReturnSameInstance_When_ResolvedMultipleTimes', () => {
      const service = { name: 'test-service' }
      container.registerSingleton('TestService', service)

      const resolved1 = container.resolve('TestService')
      const resolved2 = container.resolve('TestService')

      expect(resolved1).toBe(resolved2)
    })
  })

  describe('registerFactory', () => {
    it('should_CreateInstance_When_FactoryRegistered', () => {
      let callCount = 0
      const factory = () => {
        callCount++
        return { name: 'factory-service' }
      }

      container.registerFactory('FactoryService', factory)
      const resolved = container.resolve('FactoryService')

      expect(resolved).toEqual({ name: 'factory-service' })
      expect(callCount).toBe(1)
    })

    it('should_CallFactoryOnce_When_ResolvedMultipleTimes', () => {
      let callCount = 0
      const factory = () => {
        callCount++
        return { name: 'factory-service' }
      }

      container.registerFactory('FactoryService', factory)
      container.resolve('FactoryService')
      container.resolve('FactoryService')

      expect(callCount).toBe(1)
    })
  })

  describe('registerClass', () => {
    class TestClass {
      name = 'test-class'
    }

    it('should_InstantiateClass_When_ClassRegistered', () => {
      container.registerClass('TestClass', TestClass)

      const resolved = container.resolve<TestClass>('TestClass')

      expect(resolved).toBeInstanceOf(TestClass)
      expect(resolved.name).toBe('test-class')
    })
  })

  describe('has', () => {
    it('should_ReturnTrue_When_ServiceRegistered', () => {
      container.registerSingleton('TestService', {})

      expect(container.has('TestService')).toBe(true)
    })

    it('should_ReturnFalse_When_ServiceNotRegistered', () => {
      expect(container.has('NonExistentService')).toBe(false)
    })
  })

  describe('remove', () => {
    it('should_RemoveService_When_Called', () => {
      container.registerSingleton('TestService', {})
      expect(container.has('TestService')).toBe(true)

      container.remove('TestService')

      expect(container.has('TestService')).toBe(false)
    })
  })

  describe('clear', () => {
    it('should_RemoveAllServices_When_Called', () => {
      container.registerSingleton('Service1', {})
      container.registerSingleton('Service2', {})

      container.clear()

      expect(container.has('Service1')).toBe(false)
      expect(container.has('Service2')).toBe(false)
    })
  })

  describe('error handling', () => {
    it('should_ThrowError_When_ServiceNotFound', () => {
      expect(() => {
        container.resolve('NonExistentService')
      }).toThrow('Service not found: NonExistentService')
    })
  })
})
