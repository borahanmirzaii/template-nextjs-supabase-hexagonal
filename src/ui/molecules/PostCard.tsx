/**
 * PostCard Molecule Component
 * Displays a social media post with status, platforms, and schedule info
 * Most reused component in the application
 */

import React from 'react'

export type PostStatus = 'draft' | 'scheduled' | 'published' | 'failed'
export type Platform = 'facebook' | 'instagram' | 'whatsapp'

export interface PostCardProps {
  id: string
  thumbnail: string
  caption: string
  platforms: Platform[]
  scheduleTime: Date
  status: PostStatus
  onClick?: () => void
  onEdit?: () => void
  onDelete?: () => void
  className?: string
}

const PostCard: React.FC<PostCardProps> = ({
  id,
  thumbnail,
  caption,
  platforms,
  scheduleTime,
  status,
  onClick,
  onEdit,
  onDelete,
  className = '',
}) => {
  const statusConfig = {
    draft: {
      color: 'border-gray-300 bg-gray-50',
      badgeColor: 'bg-gray-500',
      text: 'Draft',
    },
    scheduled: {
      color: 'border-blue-500 bg-blue-50',
      badgeColor: 'bg-blue-500',
      text: 'Scheduled',
    },
    published: {
      color: 'border-green-500 bg-green-50',
      badgeColor: 'bg-green-500',
      text: 'Published',
    },
    failed: {
      color: 'border-red-500 bg-red-50',
      badgeColor: 'bg-red-500',
      text: 'Failed',
    },
  }

  const platformConfig = {
    facebook: { color: '#1877F2', name: 'Facebook' },
    instagram: { color: '#E4405F', name: 'Instagram' },
    whatsapp: { color: '#25D366', name: 'WhatsApp' },
  }

  const config = statusConfig[status]

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date)
  }

  const truncateCaption = (text: string, maxLines: number = 2) => {
    // Simple truncation - in production would use CSS line-clamp
    const words = text.split(' ')
    if (words.length > 20) {
      return words.slice(0, 20).join(' ') + '...'
    }
    return text
  }

  return (
    <div
      data-testid="post-card"
      data-post-id={id}
      className={`
        relative rounded-lg border-2 overflow-hidden
        transition-all duration-200
        hover:shadow-lg hover:scale-[1.02]
        cursor-pointer
        ${config.color}
        ${className}
      `}
      onClick={onClick}
      role="article"
      aria-label={`Post ${status}: ${caption}`}
    >
      {/* Status Badge */}
      <div className="absolute top-2 right-2 z-10">
        <span
          className={`
            px-2 py-1 rounded-full text-xs font-medium text-white
            ${config.badgeColor}
          `}
        >
          {config.text}
        </span>
      </div>

      {/* Thumbnail */}
      <div className="relative aspect-video bg-gray-200">
        <img
          src={thumbnail}
          alt={`Post thumbnail: ${truncateCaption(caption, 1)}`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Caption */}
        <p
          className="text-sm text-gray-900 mb-3 line-clamp-2"
          title={caption}
        >
          {truncateCaption(caption)}
        </p>

        {/* Platform Icons */}
        <div className="flex items-center gap-2 mb-3">
          {platforms.map((platform) => (
            <div
              key={platform}
              className="w-6 h-6 rounded-full flex items-center justify-center"
              style={{ backgroundColor: platformConfig[platform].color }}
              title={platformConfig[platform].name}
              aria-label={platformConfig[platform].name}
            >
              <span className="text-white text-xs font-bold">
                {platform[0].toUpperCase()}
              </span>
            </div>
          ))}
        </div>

        {/* Schedule Time */}
        <div className="flex items-center justify-between text-xs text-gray-600">
          <span>
            {status === 'published' ? 'Published' : 'Scheduled'}:{' '}
            {formatDate(scheduleTime)}
          </span>

          {/* Actions */}
          {(onEdit || onDelete) && (
            <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
              {onEdit && (
                <button
                  onClick={onEdit}
                  className="px-2 py-1 text-blue-600 hover:bg-blue-100 rounded"
                  aria-label="Edit post"
                >
                  Edit
                </button>
              )}
              {onDelete && (
                <button
                  onClick={onDelete}
                  className="px-2 py-1 text-red-600 hover:bg-red-100 rounded"
                  aria-label="Delete post"
                >
                  Delete
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PostCard
