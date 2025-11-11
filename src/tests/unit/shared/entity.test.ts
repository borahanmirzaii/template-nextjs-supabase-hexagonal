/**
 * Unit Tests for Base Entity
 */

import { Entity, EntityProps } from '@/shared/types/entity.type'

interface TestEntityProps extends EntityProps {
  name: string
}

class TestEntity extends Entity<TestEntityProps> {
  get name(): string {
    return this.props.name
  }
}

describe('Entity', () => {
  const createTestEntity = (
    id: string,
    name: string = 'test'
  ): TestEntity => {
    return new TestEntity({
      id,
      name,
      createdAt: new Date(),
      updatedAt: new Date(),
    })
  }

  describe('equals', () => {
    it('should_ReturnTrue_When_EntitiesHaveSameId', () => {
      const entity1 = createTestEntity('123', 'Entity 1')
      const entity2 = createTestEntity('123', 'Entity 2')

      expect(entity1.equals(entity2)).toBe(true)
    })

    it('should_ReturnFalse_When_EntitiesHaveDifferentIds', () => {
      const entity1 = createTestEntity('123')
      const entity2 = createTestEntity('456')

      expect(entity1.equals(entity2)).toBe(false)
    })

    it('should_ReturnTrue_When_ComparingWithSelf', () => {
      const entity = createTestEntity('123')

      expect(entity.equals(entity)).toBe(true)
    })

    it('should_ReturnFalse_When_ComparingWithUndefined', () => {
      const entity = createTestEntity('123')

      expect(entity.equals(undefined)).toBe(false)
    })
  })

  describe('properties', () => {
    it('should_ExposeId_When_EntityCreated', () => {
      const entity = createTestEntity('test-id')

      expect(entity.id).toBe('test-id')
    })

    it('should_ExposeCreatedAt_When_EntityCreated', () => {
      const now = new Date()
      const entity = new TestEntity({
        id: '123',
        name: 'test',
        createdAt: now,
        updatedAt: now,
      })

      expect(entity.createdAt).toBe(now)
    })

    it('should_ExposeUpdatedAt_When_EntityCreated', () => {
      const now = new Date()
      const entity = new TestEntity({
        id: '123',
        name: 'test',
        createdAt: now,
        updatedAt: now,
      })

      expect(entity.updatedAt).toBe(now)
    })
  })
})
