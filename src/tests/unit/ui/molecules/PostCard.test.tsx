/**
 * Unit Tests for PostCard Component
 * Testing all states and interactions
 */

import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import PostCard from '@/ui/molecules/PostCard'
import { PostCardProps } from '@/ui/molecules/PostCard'

const defaultProps: PostCardProps = {
  id: 'post-123',
  thumbnail: 'https://via.placeholder.com/400x300',
  caption: 'This is a test post caption',
  platforms: ['facebook', 'instagram'],
  scheduleTime: new Date('2025-01-15T10:00:00'),
  status: 'scheduled',
}

describe('PostCard', () => {
  describe('Rendering', () => {
    it('should_RenderPostCard_When_ProvidedProps', () => {
      render(<PostCard {...defaultProps} />)
      expect(screen.getByTestId('post-card')).toBeInTheDocument()
    })

    it('should_RenderThumbnail_When_ThumbnailProvided', () => {
      render(<PostCard {...defaultProps} />)
      const img = screen.getByAlt(/post thumbnail/i)
      expect(img).toBeInTheDocument()
      expect(img).toHaveAttribute('src', defaultProps.thumbnail)
    })

    it('should_RenderCaption_When_CaptionProvided', () => {
      render(<PostCard {...defaultProps} />)
      expect(screen.getByText(defaultProps.caption)).toBeInTheDocument()
    })

    it('should_TruncateCaption_When_CaptionIsTooLong', () => {
      const longCaption = 'word '.repeat(25)
      render(<PostCard {...defaultProps} caption={longCaption} />)
      const captionEl = screen.getByTitle(longCaption)
      expect(captionEl.textContent).toContain('...')
    })
  })

  describe('Status States', () => {
    it('should_ShowDraftStyle_When_StatusIsDraft', () => {
      render(<PostCard {...defaultProps} status="draft" />)
      expect(screen.getByText('Draft')).toBeInTheDocument()
      expect(screen.getByTestId('post-card')).toHaveClass('border-gray-300')
    })

    it('should_ShowScheduledStyle_When_StatusIsScheduled', () => {
      render(<PostCard {...defaultProps} status="scheduled" />)
      expect(screen.getByText('Scheduled')).toBeInTheDocument()
      expect(screen.getByTestId('post-card')).toHaveClass('border-blue-500')
    })

    it('should_ShowPublishedStyle_When_StatusIsPublished', () => {
      render(<PostCard {...defaultProps} status="published" />)
      expect(screen.getByText('Published')).toBeInTheDocument()
      expect(screen.getByTestId('post-card')).toHaveClass('border-green-500')
    })

    it('should_ShowFailedStyle_When_StatusIsFailed', () => {
      render(<PostCard {...defaultProps} status="failed" />)
      expect(screen.getByText('Failed')).toBeInTheDocument()
      expect(screen.getByTestId('post-card')).toHaveClass('border-red-500')
    })
  })

  describe('Platforms', () => {
    it('should_RenderPlatformIcons_When_PlatformsProvided', () => {
      render(<PostCard {...defaultProps} />)
      expect(screen.getByLabelText('Facebook')).toBeInTheDocument()
      expect(screen.getByLabelText('Instagram')).toBeInTheDocument()
    })

    it('should_RenderAllPlatforms_When_AllPlatformsSelected', () => {
      render(
        <PostCard
          {...defaultProps}
          platforms={['facebook', 'instagram', 'whatsapp']}
        />
      )
      expect(screen.getByLabelText('Facebook')).toBeInTheDocument()
      expect(screen.getByLabelText('Instagram')).toBeInTheDocument()
      expect(screen.getByLabelText('WhatsApp')).toBeInTheDocument()
    })
  })

  describe('Schedule Time', () => {
    it('should_FormatScheduleTime_When_Displayed', () => {
      render(<PostCard {...defaultProps} />)
      // Should show formatted date
      expect(screen.getByText(/Scheduled:/i)).toBeInTheDocument()
    })

    it('should_ShowPublishedLabel_When_StatusIsPublished', () => {
      render(<PostCard {...defaultProps} status="published" />)
      expect(screen.getByText(/Published:/i)).toBeInTheDocument()
    })
  })

  describe('Interactions', () => {
    it('should_CallOnClick_When_CardIsClicked', () => {
      const handleClick = jest.fn()
      render(<PostCard {...defaultProps} onClick={handleClick} />)
      fireEvent.click(screen.getByTestId('post-card'))
      expect(handleClick).toHaveBeenCalledTimes(1)
    })

    it('should_CallOnEdit_When_EditButtonClicked', () => {
      const handleEdit = jest.fn()
      render(<PostCard {...defaultProps} onEdit={handleEdit} />)
      fireEvent.click(screen.getByLabelText('Edit post'))
      expect(handleEdit).toHaveBeenCalledTimes(1)
    })

    it('should_CallOnDelete_When_DeleteButtonClicked', () => {
      const handleDelete = jest.fn()
      render(<PostCard {...defaultProps} onDelete={handleDelete} />)
      fireEvent.click(screen.getByLabelText('Delete post'))
      expect(handleDelete).toHaveBeenCalledTimes(1)
    })

    it('should_NotCallOnClick_When_ActionButtonClicked', () => {
      const handleClick = jest.fn()
      const handleEdit = jest.fn()
      render(<PostCard {...defaultProps} onClick={handleClick} onEdit={handleEdit} />)
      fireEvent.click(screen.getByLabelText('Edit post'))
      expect(handleClick).not.toHaveBeenCalled()
    })
  })

  describe('Accessibility', () => {
    it('should_HaveArticleRole_When_Rendered', () => {
      render(<PostCard {...defaultProps} />)
      expect(screen.getByRole('article')).toBeInTheDocument()
    })

    it('should_HaveAriaLabel_When_Rendered', () => {
      render(<PostCard {...defaultProps} />)
      const card = screen.getByRole('article')
      expect(card).toHaveAttribute('aria-label')
    })

    it('should_HaveImageAlt_When_ThumbnailRendered', () => {
      render(<PostCard {...defaultProps} />)
      const img = screen.getByAlt(/post thumbnail/i)
      expect(img).toHaveAttribute('alt')
    })

    it('should_LazyLoadImage_When_Rendered', () => {
      render(<PostCard {...defaultProps} />)
      const img = screen.getByAlt(/post thumbnail/i)
      expect(img).toHaveAttribute('loading', 'lazy')
    })
  })

  describe('Visual Effects', () => {
    it('should_HaveHoverEffect_When_Rendered', () => {
      render(<PostCard {...defaultProps} />)
      const card = screen.getByTestId('post-card')
      expect(card).toHaveClass('hover:shadow-lg', 'hover:scale-[1.02]')
    })

    it('should_BeCursorPointer_When_OnClickProvided', () => {
      render(<PostCard {...defaultProps} onClick={() => {}} />)
      expect(screen.getByTestId('post-card')).toHaveClass('cursor-pointer')
    })
  })
})
