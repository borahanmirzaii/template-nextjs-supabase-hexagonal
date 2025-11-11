/**
 * Design Tokens: Colors
 * Color palette for the application with light and dark mode support
 */

export const colors = {
  // Brand Colors
  brand: {
    primary: '#3B82F6', // Blue
    secondary: '#10B981', // Green
    tertiary: '#8B5CF6', // Purple
  },

  // Platform Colors
  platform: {
    facebook: '#1877F2',
    instagram: '#E4405F',
    whatsapp: '#25D366',
    instagramGradient: 'linear-gradient(45deg, #833AB4 0%, #FD1D1D 50%, #F77737 100%)',
  },

  // Status Colors
  status: {
    draft: '#6B7280', // Gray
    scheduled: '#3B82F6', // Blue
    published: '#10B981', // Green
    failed: '#EF4444', // Red
  },

  // Semantic Colors
  semantic: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },

  // Light Mode
  light: {
    bg: {
      primary: '#FFFFFF',
      secondary: '#F9FAFB',
      tertiary: '#F3F4F6',
      elevated: '#FFFFFF',
    },
    text: {
      primary: '#111827',
      secondary: '#6B7280',
      tertiary: '#9CA3AF',
      inverse: '#FFFFFF',
    },
    border: {
      default: '#E5E7EB',
      hover: '#D1D5DB',
      focus: '#3B82F6',
    },
  },

  // Dark Mode (NOT pure black for better readability)
  dark: {
    bg: {
      primary: '#1E1E1E', // Not pure black
      secondary: '#2D2D2D',
      tertiary: '#3D3D3D',
      elevated: '#2D2D2D',
    },
    text: {
      primary: '#E0E0E0',
      secondary: '#A0A0A0',
      tertiary: '#6B7280',
      inverse: '#1E1E1E',
    },
    border: {
      default: '#3F3F3F',
      hover: '#4F4F4F',
      focus: '#3B82F6',
    },
  },

  // Gradients
  gradients: {
    instagram: 'linear-gradient(45deg, #833AB4 0%, #FD1D1D 50%, #F77737 100%)',
    bluePurple: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
    success: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
  },
} as const

export type ColorToken = typeof colors

/**
 * Get color value for current theme
 */
export function getColor(
  path: string,
  theme: 'light' | 'dark' = 'light'
): string {
  const parts = path.split('.')
  let value: any = colors

  for (const part of parts) {
    if (part === 'theme') {
      value = value[theme]
    } else {
      value = value[part]
    }
  }

  return value as string
}
