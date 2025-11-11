/**
 * useRateLimit Hook
 * Monitor and display Meta API rate limit status
 */

import { useState, useEffect, useCallback } from 'react'

export interface RateLimitState {
  current: number
  limit: number
  resetTime: Date
  percentage: number
  status: 'safe' | 'warning' | 'critical'
}

interface UseRateLimitConfig {
  warningThreshold?: number // Default: 0.75 (75%)
  criticalThreshold?: number // Default: 0.9 (90%)
  refreshInterval?: number // ms, default: 60000 (1 minute)
}

export function useRateLimit(
  apiEndpoint?: string,
  config: UseRateLimitConfig = {}
) {
  const {
    warningThreshold = 0.75,
    criticalThreshold = 0.9,
    refreshInterval = 60000,
  } = config

  const [rateLimit, setRateLimit] = useState<RateLimitState>({
    current: 0,
    limit: 0,
    resetTime: new Date(),
    percentage: 0,
    status: 'safe',
  })

  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const fetchRateLimit = useCallback(async () => {
    if (!apiEndpoint) {
      setIsLoading(false)
      return
    }

    try {
      const response = await fetch(apiEndpoint)
      if (!response.ok) {
        throw new Error('Failed to fetch rate limit')
      }

      const data = await response.json()

      const percentage = data.limit > 0 ? data.current / data.limit : 0
      let status: RateLimitState['status'] = 'safe'

      if (percentage >= criticalThreshold) {
        status = 'critical'
      } else if (percentage >= warningThreshold) {
        status = 'warning'
      }

      setRateLimit({
        current: data.current,
        limit: data.limit,
        resetTime: new Date(data.resetTime),
        percentage,
        status,
      })

      setError(null)
    } catch (err) {
      setError(err as Error)
    } finally {
      setIsLoading(false)
    }
  }, [apiEndpoint, warningThreshold, criticalThreshold])

  // Initial fetch
  useEffect(() => {
    fetchRateLimit()
  }, [fetchRateLimit])

  // Periodic refresh
  useEffect(() => {
    if (!apiEndpoint) return

    const interval = setInterval(fetchRateLimit, refreshInterval)
    return () => clearInterval(interval)
  }, [apiEndpoint, refreshInterval, fetchRateLimit])

  // Calculate time until reset
  const getTimeUntilReset = useCallback(() => {
    const now = new Date()
    const diff = rateLimit.resetTime.getTime() - now.getTime()
    if (diff <= 0) return '0m'

    const minutes = Math.floor(diff / 60000)
    const seconds = Math.floor((diff % 60000) / 1000)

    if (minutes > 60) {
      const hours = Math.floor(minutes / 60)
      return `${hours}h ${minutes % 60}m`
    }

    return minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`
  }, [rateLimit.resetTime])

  return {
    ...rateLimit,
    isLoading,
    error,
    refresh: fetchRateLimit,
    timeUntilReset: getTimeUntilReset(),
  }
}
