/**
 * useOptimisticUpdate Hook
 * Implements optimistic UI updates for better perceived performance
 */

import { useState, useCallback, useRef } from 'react'

export interface OptimisticUpdateConfig<T> {
  immediate: boolean
  rollbackOn: 'error' | 'timeout'
  timeout?: number
  onSuccess?: (data: T) => void
  onError?: (error: Error) => void
}

interface OptimisticState<T> {
  data: T
  isOptimistic: boolean
  isPending: boolean
  error: Error | null
}

export function useOptimisticUpdate<T>(
  initialData: T,
  config: OptimisticUpdateConfig<T> = {
    immediate: true,
    rollbackOn: 'error',
    timeout: 3000,
  }
) {
  const [state, setState] = useState<OptimisticState<T>>({
    data: initialData,
    isOptimistic: false,
    isPending: false,
    error: null,
  })

  const timeoutRef = useRef<NodeJS.Timeout>()
  const previousDataRef = useRef<T>(initialData)

  const update = useCallback(
    async (
      optimisticData: T,
      asyncUpdate: () => Promise<T>
    ): Promise<T | null> => {
      // Clear any existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }

      // Store previous data for rollback
      previousDataRef.current = state.data

      // Apply optimistic update immediately if configured
      if (config.immediate) {
        setState({
          data: optimisticData,
          isOptimistic: true,
          isPending: true,
          error: null,
        })
      } else {
        setState((prev) => ({ ...prev, isPending: true, error: null }))
      }

      try {
        // Set timeout if configured
        if (config.timeout && config.rollbackOn === 'timeout') {
          timeoutRef.current = setTimeout(() => {
            setState({
              data: previousDataRef.current,
              isOptimistic: false,
              isPending: false,
              error: new Error('Update timeout'),
            })
          }, config.timeout)
        }

        // Perform actual update
        const result = await asyncUpdate()

        // Clear timeout on success
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
        }

        // Apply actual result
        setState({
          data: result,
          isOptimistic: false,
          isPending: false,
          error: null,
        })

        config.onSuccess?.(result)
        return result
      } catch (error) {
        // Clear timeout on error
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
        }

        const err = error as Error

        // Rollback on error if configured
        if (config.rollbackOn === 'error') {
          setState({
            data: previousDataRef.current,
            isOptimistic: false,
            isPending: false,
            error: err,
          })
        } else {
          setState((prev) => ({
            ...prev,
            isOptimistic: false,
            isPending: false,
            error: err,
          }))
        }

        config.onError?.(err)
        return null
      }
    },
    [config, state.data]
  )

  const reset = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setState({
      data: initialData,
      isOptimistic: false,
      isPending: false,
      error: null,
    })
  }, [initialData])

  return {
    data: state.data,
    isOptimistic: state.isOptimistic,
    isPending: state.isPending,
    error: state.error,
    update,
    reset,
  }
}
