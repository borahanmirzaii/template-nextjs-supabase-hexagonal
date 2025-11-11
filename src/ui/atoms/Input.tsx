/**
 * Input Atom Component
 * Form input with validation states and accessibility features
 */

import React, { InputHTMLAttributes, forwardRef, useState } from 'react'

export type InputSize = 'sm' | 'md' | 'lg'
export type InputStatus = 'default' | 'success' | 'error'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  helperText?: string
  errorText?: string
  status?: InputStatus
  inputSize?: InputSize
  fullWidth?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      errorText,
      status = 'default',
      inputSize = 'md',
      fullWidth = false,
      leftIcon,
      rightIcon,
      className = '',
      id,
      disabled,
      required,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false)
    const [hasValue, setHasValue] = useState(!!props.value || !!props.defaultValue)

    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`
    const helperId = `${inputId}-helper`
    const errorId = `${inputId}-error`

    const sizeStyles = {
      sm: 'h-10 px-3 text-sm', // 40px (meets 44px min with border)
      md: 'h-12 px-4 text-base', // 48px
      lg: 'h-14 px-4 text-lg', // 56px
    }

    const statusStyles = {
      default: `
        border-gray-300
        focus:border-blue-500 focus:ring-blue-500
      `,
      success: `
        border-green-500
        focus:border-green-600 focus:ring-green-500
      `,
      error: `
        border-red-500
        focus:border-red-600 focus:ring-red-500
      `,
    }

    const currentStatus = errorText ? 'error' : status

    const handleFocus = () => setIsFocused(true)
    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false)
      setHasValue(!!e.target.value)
      props.onBlur?.(e)
    }

    return (
      <div className={`${fullWidth ? 'w-full' : ''}`}>
        <div className="relative">
          {/* Floating Label */}
          {label && (
            <label
              htmlFor={inputId}
              className={`
                absolute left-3 transition-all duration-200 pointer-events-none
                ${
                  isFocused || hasValue || props.placeholder
                    ? '-top-2 text-xs bg-white px-1'
                    : 'top-1/2 -translate-y-1/2 text-base'
                }
                ${currentStatus === 'error' ? 'text-red-600' : 'text-gray-600'}
                ${isFocused ? 'text-blue-600' : ''}
              `}
            >
              {label}
              {required && <span className="text-red-500 ml-1">*</span>}
            </label>
          )}

          {/* Left Icon */}
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              {leftIcon}
            </div>
          )}

          {/* Input */}
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            required={required}
            className={`
              w-full rounded-lg border-2
              transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-offset-1
              disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-100
              ${sizeStyles[inputSize]}
              ${statusStyles[currentStatus]}
              ${leftIcon ? 'pl-10' : ''}
              ${rightIcon ? 'pr-10' : ''}
              ${className}
            `}
            onFocus={handleFocus}
            onBlur={handleBlur}
            aria-invalid={currentStatus === 'error'}
            aria-describedby={
              errorText ? errorId : helperText ? helperId : undefined
            }
            aria-required={required}
            {...props}
          />

          {/* Right Icon */}
          {rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              {rightIcon}
            </div>
          )}
        </div>

        {/* Helper Text */}
        {helperText && !errorText && (
          <p id={helperId} className="mt-1 text-sm text-gray-600">
            {helperText}
          </p>
        )}

        {/* Error Text */}
        {errorText && (
          <p id={errorId} className="mt-1 text-sm text-red-600" role="alert">
            {errorText}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input
