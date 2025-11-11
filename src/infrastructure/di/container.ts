/**
 * Dependency Injection Container
 * Simple DI container for managing dependencies across the application
 * Implements the Dependency Inversion Principle
 */

type Constructor<T> = new (...args: never[]) => T
type Factory<T> = () => T

export class Container {
  private services: Map<string, unknown> = new Map()
  private factories: Map<string, Factory<unknown>> = new Map()

  /**
   * Register a singleton instance
   */
  registerSingleton<T>(token: string, instance: T): void {
    this.services.set(token, instance)
  }

  /**
   * Register a factory function for lazy instantiation
   */
  registerFactory<T>(token: string, factory: Factory<T>): void {
    this.factories.set(token, factory)
  }

  /**
   * Register a class constructor as a singleton
   */
  registerClass<T>(token: string, constructor: Constructor<T>): void {
    const instance = new constructor()
    this.registerSingleton(token, instance)
  }

  /**
   * Resolve a dependency by token
   */
  resolve<T>(token: string): T {
    // Check if instance already exists
    if (this.services.has(token)) {
      return this.services.get(token) as T
    }

    // Check if factory exists
    if (this.factories.has(token)) {
      const factory = this.factories.get(token) as Factory<T>
      const instance = factory()
      this.services.set(token, instance)
      return instance
    }

    throw new Error(`Service not found: ${token}`)
  }

  /**
   * Check if a service is registered
   */
  has(token: string): boolean {
    return this.services.has(token) || this.factories.has(token)
  }

  /**
   * Clear all services (useful for testing)
   */
  clear(): void {
    this.services.clear()
    this.factories.clear()
  }

  /**
   * Remove a specific service
   */
  remove(token: string): void {
    this.services.delete(token)
    this.factories.delete(token)
  }
}

/**
 * Global container instance
 */
export const container = new Container()

/**
 * Service tokens for dependency injection
 */
export const ServiceTokens = {
  // Infrastructure
  SUPABASE_CLIENT: 'SupabaseClient',
  META_CLIENT: 'MetaClient',

  // Repositories (will be added in Phase 2)
  // USER_REPOSITORY: 'UserRepository',

  // Use Cases (will be added in Phase 2)
  // CREATE_USER_USE_CASE: 'CreateUserUseCase',
} as const
