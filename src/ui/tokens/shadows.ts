/**
 * Design Tokens: Shadows
 * Box shadows and elevation levels for depth perception
 */

export const shadows = {
  // None
  none: 'none',

  // Subtle shadows for cards and containers
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  base: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',

  // Inner shadows
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',

  // Colored shadows for focus states
  focus: {
    primary: '0 0 0 3px rgba(59, 130, 246, 0.5)', // Blue
    success: '0 0 0 3px rgba(16, 185, 129, 0.5)', // Green
    error: '0 0 0 3px rgba(239, 68, 68, 0.5)', // Red
    warning: '0 0 0 3px rgba(245, 158, 11, 0.5)', // Yellow
  },
} as const

export type ShadowToken = typeof shadows

/**
 * Dark mode shadow adjustments
 * Shadows need to be more subtle in dark mode
 */
export const darkShadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
  base: '0 1px 3px 0 rgba(0, 0, 0, 0.4), 0 1px 2px 0 rgba(0, 0, 0, 0.3)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -1px rgba(0, 0, 0, 0.3)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -2px rgba(0, 0, 0, 0.3)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 10px 10px -5px rgba(0, 0, 0, 0.3)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
} as const

/**
 * Elevation levels for component hierarchy
 */
export const elevation = {
  0: shadows.none,
  1: shadows.sm,
  2: shadows.base,
  3: shadows.md,
  4: shadows.lg,
  5: shadows.xl,
  6: shadows['2xl'],
} as const

/**
 * Component-specific shadow presets
 */
export const componentShadows = {
  button: {
    default: shadows.sm,
    hover: shadows.md,
    active: shadows.none,
  },
  card: {
    default: shadows.base,
    hover: shadows.lg,
  },
  dropdown: shadows.lg,
  modal: shadows['2xl'],
  toast: shadows.lg,
  tooltip: shadows.md,
} as const
