/**
 * Unit Tests for Input Component
 * Testing accessibility, validation states, and user interactions
 */

import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import Input from '@/ui/atoms/Input'

describe('Input', () => {
  describe('Rendering', () => {
    it('should_RenderInput_When_Mounted', () => {
      render(<Input />)
      expect(screen.getByRole('textbox')).toBeInTheDocument()
    })

    it('should_RenderWithLabel_When_LabelProvided', () => {
      render(<Input label="Email" />)
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    })

    it('should_ShowRequiredIndicator_When_RequiredIsTrue', () => {
      render(<Input label="Email" required />)
      const label = screen.getByText(/email/i)
      expect(label.querySelector('.text-red-500')).toBeInTheDocument()
    })

    it('should_RenderHelperText_When_Provided', () => {
      render(<Input helperText="Enter your email address" />)
      expect(screen.getByText(/enter your email address/i)).toBeInTheDocument()
    })

    it('should_RenderErrorText_When_Provided', () => {
      render(<Input errorText="Invalid email" />)
      const errorText = screen.getByRole('alert')
      expect(errorText).toHaveTextContent(/invalid email/i)
    })
  })

  describe('Sizes', () => {
    it('should_RenderMediumSize_When_NoSizeSpecified', () => {
      render(<Input />)
      expect(screen.getByRole('textbox')).toHaveClass('h-12')
    })

    it('should_RenderSmallSize_When_SizeIsSmall', () => {
      render(<Input inputSize="sm" />)
      expect(screen.getByRole('textbox')).toHaveClass('h-10')
    })

    it('should_RenderLargeSize_When_SizeIsLarge', () => {
      render(<Input inputSize="lg" />)
      expect(screen.getByRole('textbox')).toHaveClass('h-14')
    })
  })

  describe('Validation States', () => {
    it('should_ShowDefaultBorder_When_StatusIsDefault', () => {
      render(<Input status="default" />)
      expect(screen.getByRole('textbox')).toHaveClass('border-gray-300')
    })

    it('should_ShowSuccessBorder_When_StatusIsSuccess', () => {
      render(<Input status="success" />)
      expect(screen.getByRole('textbox')).toHaveClass('border-green-500')
    })

    it('should_ShowErrorBorder_When_StatusIsError', () => {
      render(<Input status="error" />)
      expect(screen.getByRole('textbox')).toHaveClass('border-red-500')
    })

    it('should_ShowErrorBorder_When_ErrorTextProvided', () => {
      render(<Input errorText="Invalid input" />)
      expect(screen.getByRole('textbox')).toHaveClass('border-red-500')
    })
  })

  describe('Icons', () => {
    it('should_RenderLeftIcon_When_Provided', () => {
      const LeftIcon = () => <span data-testid="left-icon">@</span>
      render(<Input leftIcon={<LeftIcon />} />)
      expect(screen.getByTestId('left-icon')).toBeInTheDocument()
    })

    it('should_RenderRightIcon_When_Provided', () => {
      const RightIcon = () => <span data-testid="right-icon">✓</span>
      render(<Input rightIcon={<RightIcon />} />)
      expect(screen.getByTestId('right-icon')).toBeInTheDocument()
    })

    it('should_AdjustPadding_When_LeftIconProvided', () => {
      const LeftIcon = () => <span>@</span>
      render(<Input leftIcon={<LeftIcon />} />)
      expect(screen.getByRole('textbox')).toHaveClass('pl-10')
    })
  })

  describe('Floating Label', () => {
    it('should_FloatLabel_When_InputHasFocus', () => {
      render(<Input label="Email" />)
      const input = screen.getByRole('textbox')
      fireEvent.focus(input)

      const label = screen.getByText(/email/i)
      expect(label).toHaveClass('-top-2', 'text-xs')
    })

    it('should_FloatLabel_When_InputHasValue', () => {
      render(<Input label="Email" value="test@example.com" onChange={() => {}} />)
      const label = screen.getByText(/email/i)
      expect(label).toHaveClass('-top-2', 'text-xs')
    })

    it('should_FloatLabel_When_PlaceholderProvided', () => {
      render(<Input label="Email" placeholder="Enter email" />)
      const label = screen.getByText(/email/i)
      expect(label).toHaveClass('-top-2', 'text-xs')
    })
  })

  describe('Interaction', () => {
    it('should_CallOnChange_When_ValueChanges', () => {
      const handleChange = jest.fn()
      render(<Input onChange={handleChange} />)
      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: 'test' } })
      expect(handleChange).toHaveBeenCalled()
    })

    it('should_CallOnFocus_When_Focused', () => {
      const handleFocus = jest.fn()
      render(<Input onFocus={handleFocus} />)
      const input = screen.getByRole('textbox')
      fireEvent.focus(input)
      expect(handleFocus).toHaveBeenCalled()
    })

    it('should_CallOnBlur_When_Blurred', () => {
      const handleBlur = jest.fn()
      render(<Input onBlur={handleBlur} />)
      const input = screen.getByRole('textbox')
      fireEvent.blur(input)
      expect(handleBlur).toHaveBeenCalled()
    })
  })

  describe('Disabled State', () => {
    it('should_BeDisabled_When_DisabledPropIsTrue', () => {
      render(<Input disabled />)
      expect(screen.getByRole('textbox')).toBeDisabled()
    })

    it('should_ShowDisabledStyles_When_Disabled', () => {
      render(<Input disabled />)
      expect(screen.getByRole('textbox')).toHaveClass('opacity-50', 'cursor-not-allowed')
    })

    it('should_NotAcceptInput_When_Disabled', () => {
      render(<Input disabled />)
      const input = screen.getByRole('textbox') as HTMLInputElement
      fireEvent.change(input, { target: { value: 'test' } })
      // Disabled inputs don't accept changes
      expect(input.value).not.toBe('test')
    })
  })

  describe('Accessibility', () => {
    it('should_HaveAriaInvalid_When_ErrorTextProvided', () => {
      render(<Input errorText="Error" />)
      expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
    })

    it('should_HaveAriaRequired_When_RequiredIsTrue', () => {
      render(<Input required />)
      expect(screen.getByRole('textbox')).toHaveAttribute('aria-required', 'true')
    })

    it('should_LinkToHelperText_When_HelperTextProvided', () => {
      render(<Input helperText="Helper text" />)
      const input = screen.getByRole('textbox')
      const helperId = input.getAttribute('aria-describedby')
      expect(helperId).toBeTruthy()
    })

    it('should_LinkToErrorText_When_ErrorTextProvided', () => {
      render(<Input errorText="Error text" />)
      const input = screen.getByRole('textbox')
      const errorId = input.getAttribute('aria-describedby')
      expect(errorId).toBeTruthy()
    })

    it('should_BeFocusable_When_NotDisabled', () => {
      render(<Input />)
      const input = screen.getByRole('textbox')
      input.focus()
      expect(input).toHaveFocus()
    })
  })

  describe('Layout', () => {
    it('should_BeFullWidth_When_FullWidthIsTrue', () => {
      render(<Input fullWidth />)
      const container = screen.getByRole('textbox').parentElement?.parentElement
      expect(container).toHaveClass('w-full')
    })
  })
})
