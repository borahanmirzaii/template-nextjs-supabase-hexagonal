/**
 * Supabase Configuration
 * Centralizes Supabase client configuration and environment variables
 */

export const supabaseConfig = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
  serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
} as const

/**
 * Validates that required Supabase environment variables are set
 * @throws Error if required variables are missing
 */
export function validateSupabaseConfig(): void {
  if (!supabaseConfig.url) {
    throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL environment variable')
  }
  if (!supabaseConfig.anonKey) {
    throw new Error(
      'Missing NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable'
    )
  }
}
