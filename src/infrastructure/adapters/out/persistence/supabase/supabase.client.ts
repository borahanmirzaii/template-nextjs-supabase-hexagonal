/**
 * Supabase Client Adapter
 * Implements the Supabase client for database operations
 * This is a driven adapter (infrastructure layer)
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js'
import { supabaseConfig } from '@/infrastructure/config/supabase.config'

let supabaseClient: SupabaseClient | null = null

/**
 * Get or create a singleton Supabase client instance
 * @returns Supabase client instance
 */
export function getSupabaseClient(): SupabaseClient {
  if (!supabaseClient) {
    supabaseClient = createClient(
      supabaseConfig.url,
      supabaseConfig.anonKey,
      {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
        },
      }
    )
  }
  return supabaseClient
}

/**
 * Get Supabase client with service role key (for server-side operations)
 * @returns Supabase client with elevated privileges
 */
export function getSupabaseServiceClient(): SupabaseClient {
  if (!supabaseConfig.serviceRoleKey) {
    throw new Error(
      'Service role key not configured. Set SUPABASE_SERVICE_ROLE_KEY environment variable.'
    )
  }

  return createClient(supabaseConfig.url, supabaseConfig.serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  })
}

/**
 * Reset the Supabase client instance (useful for testing)
 */
export function resetSupabaseClient(): void {
  supabaseClient = null
}
