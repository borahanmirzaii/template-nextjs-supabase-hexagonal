/**
 * useMetaAPI Hook
 * Wrapper for Meta Graph API calls with error handling and retries
 */

import { useState, useCallback } from 'react'
import { logger } from '@/shared/utils/logger'

export interface MetaAPIConfig {
  accessToken?: string
  apiVersion?: string
  retryAttempts?: number
  retryDelay?: number
}

export interface MetaAPIError {
  code: number
  message: string
  type: string
  fbtrace_id?: string
}

interface MetaAPIState<T> {
  data: T | null
  isLoading: boolean
  error: MetaAPIError | null
}

export function useMetaAPI<T = any>(config: MetaAPIConfig = {}) {
  const {
    accessToken = process.env.NEXT_PUBLIC_META_ACCESS_TOKEN,
    apiVersion = 'v18.0',
    retryAttempts = 3,
    retryDelay = 1000,
  } = config

  const [state, setState] = useState<MetaAPIState<T>>({
    data: null,
    isLoading: false,
    error: null,
  })

  const call = useCallback(
    async (
      endpoint: string,
      options: RequestInit = {}
    ): Promise<T | null> => {
      setState({ data: null, isLoading: true, error: null })

      const baseUrl = `https://graph.facebook.com/${apiVersion}`
      const url = `${baseUrl}${endpoint}`

      let lastError: MetaAPIError | null = null
      let attempt = 0

      while (attempt < retryAttempts) {
        try {
          const response = await fetch(url, {
            ...options,
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${accessToken}`,
              ...options.headers,
            },
          })

          const data = await response.json()

          if (!response.ok) {
            const error: MetaAPIError = data.error || {
              code: response.status,
              message: 'Unknown error',
              type: 'api_error',
            }

            // Check if error is retryable
            const isRetryable = [
              1, // API Unknown
              2, // API Service
              4, // API Too Many Calls
              17, // API User Too Many Calls
              32, // API Temporarily Blocked
              613, // Calls Per Hour Exceeded
            ].includes(error.code)

            if (!isRetryable || attempt === retryAttempts - 1) {
              throw error
            }

            // Exponential backoff
            const delay = retryDelay * Math.pow(2, attempt)
            logger.warn(`Meta API error, retrying in ${delay}ms`, {
              error,
              attempt,
            })

            await new Promise((resolve) => setTimeout(resolve, delay))
            lastError = error
            attempt++
            continue
          }

          setState({ data, isLoading: false, error: null })
          return data as T
        } catch (error) {
          if (attempt === retryAttempts - 1) {
            const apiError = error as MetaAPIError
            setState({ data: null, isLoading: false, error: apiError })
            logger.error('Meta API call failed after retries', { error })
            return null
          }

          lastError = error as MetaAPIError
          attempt++
        }
      }

      setState({ data: null, isLoading: false, error: lastError })
      return null
    },
    [accessToken, apiVersion, retryAttempts, retryDelay]
  )

  const get = useCallback(
    (endpoint: string, params?: Record<string, string>) => {
      const queryString = params
        ? `?${new URLSearchParams(params).toString()}`
        : ''
      return call(`${endpoint}${queryString}`, { method: 'GET' })
    },
    [call]
  )

  const post = useCallback(
    (endpoint: string, body?: any) => {
      return call(endpoint, {
        method: 'POST',
        body: JSON.stringify(body),
      })
    },
    [call]
  )

  const put = useCallback(
    (endpoint: string, body?: any) => {
      return call(endpoint, {
        method: 'PUT',
        body: JSON.stringify(body),
      })
    },
    [call]
  )

  const del = useCallback(
    (endpoint: string) => {
      return call(endpoint, { method: 'DELETE' })
    },
    [call]
  )

  return {
    ...state,
    call,
    get,
    post,
    put,
    delete: del,
  }
}
