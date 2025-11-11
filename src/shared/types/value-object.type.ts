/**
 * Base Value Object Type
 * All domain value objects should extend this base class
 * Value objects are immutable and compared by their values, not identity
 */

export abstract class ValueObject<T> {
  protected readonly props: T

  constructor(props: T) {
    this.props = Object.freeze(props)
  }

  /**
   * Compares two value objects for equality based on their properties
   */
  equals(vo?: ValueObject<T>): boolean {
    if (!vo) {
      return false
    }

    if (this === vo) {
      return true
    }

    return JSON.stringify(this.props) === JSON.stringify(vo.props)
  }
}
