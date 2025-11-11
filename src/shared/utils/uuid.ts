/**
 * UUID Generator Utility
 * Generates UUIDs for entity IDs
 */

import { randomUUID } from 'crypto'

/**
 * Generate a new UUID v4
 */
export function generateUUID(): string {
  // In Node.js environment (server-side)
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }

  // Fallback for older environments
  return randomUUID()
}

/**
 * Validate UUID format
 */
export function isValidUUID(uuid: string): boolean {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[4][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  return uuidRegex.test(uuid)
}
