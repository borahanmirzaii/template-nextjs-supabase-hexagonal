/**
 * Base Entity Type
 * All domain entities should extend this base class
 */

export interface EntityProps {
  id: string
  createdAt: Date
  updatedAt: Date
}

export abstract class Entity<T extends EntityProps> {
  protected readonly props: T

  constructor(props: T) {
    this.props = props
  }

  get id(): string {
    return this.props.id
  }

  get createdAt(): Date {
    return this.props.createdAt
  }

  get updatedAt(): Date {
    return this.props.updatedAt
  }

  /**
   * Compares two entities for equality based on their ID
   */
  equals(entity?: Entity<T>): boolean {
    if (!entity) {
      return false
    }

    if (this === entity) {
      return true
    }

    return this.id === entity.id
  }
}
