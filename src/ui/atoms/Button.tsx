/**
 * Button Atom Component
 * Reusable button with multiple variants, sizes, and states
 */

import React, { ButtonHTMLAttributes, forwardRef } from 'react'
import { colors } from '../tokens/colors'

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  fullWidth?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      fullWidth = false,
      disabled,
      leftIcon,
      rightIcon,
      className = '',
      ...props
    },
    ref
  ) => {
    const baseStyles = `
      inline-flex items-center justify-center
      font-medium rounded-lg
      transition-all duration-200
      focus:outline-none focus:ring-2 focus:ring-offset-2
      disabled:opacity-50 disabled:cursor-not-allowed
      ${fullWidth ? 'w-full' : ''}
    `

    const variantStyles = {
      primary: `
        bg-blue-600 text-white
        hover:bg-blue-700 hover:scale-95
        focus:ring-blue-500
        active:bg-blue-800
      `,
      secondary: `
        bg-green-600 text-white
        hover:bg-green-700 hover:scale-95
        focus:ring-green-500
        active:bg-green-800
      `,
      tertiary: `
        bg-gray-200 text-gray-900
        hover:bg-gray-300 hover:scale-95
        focus:ring-gray-500
        active:bg-gray-400
      `,
      ghost: `
        bg-transparent text-gray-700
        hover:bg-gray-100 hover:scale-95
        focus:ring-gray-500
        active:bg-gray-200
      `,
    }

    const sizeStyles = {
      sm: 'h-8 px-3 text-sm', // 32px height
      md: 'h-10 px-4 text-base', // 40px height
      lg: 'h-12 px-6 text-lg', // 48px height
    }

    // Ensure minimum 44x44px touch target for accessibility
    const touchTargetStyle = size === 'sm' ? 'min-w-[44px] min-h-[44px]' : ''

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`
          ${baseStyles}
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${touchTargetStyle}
          ${className}
        `}
        aria-busy={isLoading}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}

        {!isLoading && leftIcon && (
          <span className="mr-2" aria-hidden="true">
            {leftIcon}
          </span>
        )}

        {children}

        {!isLoading && rightIcon && (
          <span className="ml-2" aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
