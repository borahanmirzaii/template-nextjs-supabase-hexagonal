/**
 * Meta Developer SDK Configuration
 * Centralizes Meta API configuration and environment variables
 */

export const metaConfig = {
  appId: process.env.NEXT_PUBLIC_META_APP_ID || '',
  appSecret: process.env.META_APP_SECRET || '',
  accessToken: process.env.META_ACCESS_TOKEN || '',
  apiVersion: 'v18.0',
  graphApiUrl: 'https://graph.facebook.com',
} as const

/**
 * Validates that required Meta environment variables are set
 * @throws Error if required variables are missing
 */
export function validateMetaConfig(): void {
  if (!metaConfig.appId) {
    throw new Error('Missing NEXT_PUBLIC_META_APP_ID environment variable')
  }
}
