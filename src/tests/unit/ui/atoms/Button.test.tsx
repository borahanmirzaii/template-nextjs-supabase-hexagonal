/**
 * Unit Tests for Button Component
 * Following TDD best practices and accessibility requirements
 */

import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import Button from '@/ui/atoms/Button'

describe('Button', () => {
  describe('Rendering', () => {
    it('should_RenderWithChildren_When_ProvidedText', () => {
      render(<Button>Click me</Button>)
      expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument()
    })

    it('should_RenderPrimaryVariant_When_NoVariantSpecified', () => {
      render(<Button>Primary</Button>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass('bg-blue-600')
    })

    it('should_RenderSecondaryVariant_When_VariantIsSecondary', () => {
      render(<Button variant="secondary">Secondary</Button>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass('bg-green-600')
    })

    it('should_RenderTertiaryVariant_When_VariantIsTertiary', () => {
      render(<Button variant="tertiary">Tertiary</Button>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass('bg-gray-200')
    })

    it('should_RenderGhostVariant_When_VariantIsGhost', () => {
      render(<Button variant="ghost">Ghost</Button>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass('bg-transparent')
    })
  })

  describe('Sizes', () => {
    it('should_RenderMediumSize_When_NoSizeSpecified', () => {
      render(<Button>Medium</Button>)
      expect(screen.getByRole('button')).toHaveClass('h-10')
    })

    it('should_RenderSmallSize_When_SizeIsSmall', () => {
      render(<Button size="sm">Small</Button>)
      expect(screen.getByRole('button')).toHaveClass('h-8')
    })

    it('should_RenderLargeSize_When_SizeIsLarge', () => {
      render(<Button size="lg">Large</Button>)
      expect(screen.getByRole('button')).toHaveClass('h-12')
    })

    it('should_MeetMinimumTouchTarget_When_SizeIsSmall', () => {
      render(<Button size="sm">Small</Button>)
      const button = screen.getByRole('button')
      // Should have min-w-[44px] min-h-[44px] for accessibility
      expect(button).toHaveClass('min-w-[44px]', 'min-h-[44px]')
    })
  })

  describe('States', () => {
    it('should_BeDisabled_When_DisabledPropIsTrue', () => {
      render(<Button disabled>Disabled</Button>)
      expect(screen.getByRole('button')).toBeDisabled()
      expect(screen.getByRole('button')).toHaveClass('opacity-50', 'cursor-not-allowed')
    })

    it('should_ShowLoadingSpinner_When_IsLoadingIsTrue', () => {
      render(<Button isLoading>Loading</Button>)
      const button = screen.getByRole('button')
      expect(button).toHaveAttribute('aria-busy', 'true')
      expect(button.querySelector('svg')).toBeInTheDocument()
      expect(button.querySelector('svg')).toHaveClass('animate-spin')
    })

    it('should_BeDisabled_When_IsLoadingIsTrue', () => {
      render(<Button isLoading>Loading</Button>)
      expect(screen.getByRole('button')).toBeDisabled()
    })
  })

  describe('Icons', () => {
    it('should_RenderLeftIcon_When_Provided', () => {
      const LeftIcon = () => <span data-testid="left-icon">←</span>
      render(<Button leftIcon={<LeftIcon />}>With Left Icon</Button>)
      expect(screen.getByTestId('left-icon')).toBeInTheDocument()
    })

    it('should_RenderRightIcon_When_Provided', () => {
      const RightIcon = () => <span data-testid="right-icon">→</span>
      render(<Button rightIcon={<RightIcon />}>With Right Icon</Button>)
      expect(screen.getByTestId('right-icon')).toBeInTheDocument()
    })

    it('should_HideIcons_When_IsLoadingIsTrue', () => {
      const LeftIcon = () => <span data-testid="left-icon">←</span>
      render(<Button isLoading leftIcon={<LeftIcon />}>Loading</Button>)
      expect(screen.queryByTestId('left-icon')).not.toBeInTheDocument()
    })
  })

  describe('Interaction', () => {
    it('should_CallOnClick_When_Clicked', () => {
      const handleClick = jest.fn()
      render(<Button onClick={handleClick}>Click me</Button>)
      fireEvent.click(screen.getByRole('button'))
      expect(handleClick).toHaveBeenCalledTimes(1)
    })

    it('should_NotCallOnClick_When_DisabledAndClicked', () => {
      const handleClick = jest.fn()
      render(<Button disabled onClick={handleClick}>Disabled</Button>)
      fireEvent.click(screen.getByRole('button'))
      expect(handleClick).not.toHaveBeenCalled()
    })

    it('should_NotCallOnClick_When_LoadingAndClicked', () => {
      const handleClick = jest.fn()
      render(<Button isLoading onClick={handleClick}>Loading</Button>)
      fireEvent.click(screen.getByRole('button'))
      expect(handleClick).not.toHaveBeenCalled()
    })
  })

  describe('Layout', () => {
    it('should_BeFullWidth_When_FullWidthIsTrue', () => {
      render(<Button fullWidth>Full Width</Button>)
      expect(screen.getByRole('button')).toHaveClass('w-full')
    })

    it('should_ApplyCustomClassName_When_Provided', () => {
      render(<Button className="custom-class">Custom</Button>)
      expect(screen.getByRole('button')).toHaveClass('custom-class')
    })
  })

  describe('Accessibility', () => {
    it('should_BeFocusable_When_NotDisabled', () => {
      render(<Button>Focusable</Button>)
      const button = screen.getByRole('button')
      button.focus()
      expect(button).toHaveFocus()
    })

    it('should_HaveFocusRing_When_Focused', () => {
      render(<Button>Focus Ring</Button>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass('focus:ring-2', 'focus:ring-offset-2')
    })

    it('should_HaveAriaLabel_When_IconOnly', () => {
      render(<Button aria-label="Close">×</Button>)
      expect(screen.getByRole('button', { name: /close/i })).toBeInTheDocument()
    })
  })
})
