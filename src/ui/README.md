# UI Component Library

This directory contains the UI component library built using Atomic Design principles for the Meta-integrated Next.js application.

## Structure

```
ui/
├── tokens/          # Design tokens (colors, typography, spacing, shadows)
├── atoms/           # Basic building blocks (Button, Input)
├── molecules/       # Combined components (PostCard, MetricCard)
├── organisms/       # Complex components (Calendar, Dashboard, Composer)
├── templates/       # Page layouts
└── hooks/           # Custom React hooks
```

## Design Tokens

Design tokens provide a single source of truth for design decisions.

### Colors

```typescript
import { colors } from '@/ui/tokens/colors'

// Brand colors
colors.brand.primary // #3B82F6 (Blue)
colors.brand.secondary // #10B981 (Green)

// Platform colors
colors.platform.facebook // #1877F2
colors.platform.instagram // #E4405F
colors.platform.whatsapp // #25D366

// Status colors
colors.status.draft // Gray
colors.status.scheduled // Blue
colors.status.published // Green
colors.status.failed // Red
```

### Typography

```typescript
import { typography, textStyles } from '@/ui/tokens/typography'

// Font families
typography.fontFamily.sans // Inter, system-ui, sans-serif
typography.fontFamily.mono // JetBrains Mono, monospace

// Font sizes
typography.fontSize.base // 1rem (16px)
typography.fontSize.lg // 1.125rem (18px)

// Predefined text styles
textStyles.h1 // Heading 1 with appropriate size and weight
textStyles.body // Body text with normal weight and line height
```

### Spacing

```typescript
import { spacing, componentSpacing } from '@/ui/tokens/spacing'

// Base spacing scale (follows 4px grid)
spacing[4] // 1rem (16px)
spacing[8] // 2rem (32px)

// Component-specific spacing
componentSpacing.button.md // { x: spacing[4], y: spacing[2.5] }
componentSpacing.card.md // spacing[6] (24px)
```

## Atoms

### Button

Versatile button component with multiple variants and states.

```typescript
import { Button } from '@/ui/atoms'

// Basic usage
<Button>Click me</Button>

// Variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="tertiary">Tertiary</Button>
<Button variant="ghost">Ghost</Button>

// Sizes (all meet 44x44px minimum touch target)
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

// States
<Button disabled>Disabled</Button>
<Button isLoading>Loading</Button>

// With icons
<Button leftIcon={<Icon />}>With Left Icon</Button>
<Button rightIcon={<Icon />}>With Right Icon</Button>

// Full width
<Button fullWidth>Full Width Button</Button>
```

**Props:**
- `variant`: 'primary' | 'secondary' | 'tertiary' | 'ghost'
- `size`: 'sm' | 'md' | 'lg'
- `isLoading`: boolean
- `fullWidth`: boolean
- `leftIcon`: ReactNode
- `rightIcon`: ReactNode
- All native button HTML attributes

### Input

Form input with floating labels, validation states, and accessibility features.

```typescript
import { Input } from '@/ui/atoms'

// Basic usage
<Input label="Email" />

// With validation
<Input
  label="Email"
  required
  status="error"
  errorText="Invalid email address"
/>

<Input
  label="Username"
  status="success"
  helperText="Username is available"
/>

// Sizes (all meet accessibility requirements)
<Input inputSize="sm" label="Small" />
<Input inputSize="md" label="Medium" />
<Input inputSize="lg" label="Large" />

// With icons
<Input
  label="Search"
  leftIcon={<SearchIcon />}
  placeholder="Search posts..."
/>

<Input
  label="Password"
  type="password"
  rightIcon={<EyeIcon />}
/>

// Full width
<Input fullWidth label="Full Width Input" />
```

**Props:**
- `label`: string
- `helperText`: string
- `errorText`: string
- `status`: 'default' | 'success' | 'error'
- `inputSize`: 'sm' | 'md' | 'lg'
- `fullWidth`: boolean
- `leftIcon`: ReactNode
- `rightIcon`: ReactNode
- All native input HTML attributes

**Accessibility Features:**
- Floating labels with proper association
- ARIA attributes for validation states
- Focus indicators with high contrast
- Screen reader support
- Keyboard navigable

## Molecules

### PostCard

Displays a social media post with thumbnail, caption, platforms, and schedule information.

```typescript
import { PostCard } from '@/ui/molecules'

<PostCard
  id="post-123"
  thumbnail="https://example.com/image.jpg"
  caption="Check out our new product launch!"
  platforms={['facebook', 'instagram']}
  scheduleTime={new Date('2025-01-15T10:00:00')}
  status="scheduled"
  onClick={() => console.log('Card clicked')}
  onEdit={() => console.log('Edit clicked')}
  onDelete={() => console.log('Delete clicked')}
/>
```

**Props:**
- `id`: string
- `thumbnail`: string (URL)
- `caption`: string (auto-truncates to 2 lines)
- `platforms`: Platform[] ('facebook' | 'instagram' | 'whatsapp')
- `scheduleTime`: Date
- `status`: 'draft' | 'scheduled' | 'published' | 'failed'
- `onClick`: () => void
- `onEdit`: () => void
- `onDelete`: () => void

**Visual States:**
- **Draft**: Gray border (#E5E7EB)
- **Scheduled**: Blue border (#3B82F6)
- **Published**: Green border (#10B981)
- **Failed**: Red border (#EF4444)

## Custom Hooks

### useMetaAPI

Wrapper for Meta Graph API calls with automatic retries and error handling.

```typescript
import { useMetaAPI } from '@/ui/hooks'

function MyComponent() {
  const { data, isLoading, error, get, post } = useMetaAPI({
    accessToken: 'your-token',
    apiVersion: 'v18.0',
    retryAttempts: 3,
  })

  const fetchPosts = async () => {
    await get('/me/posts', { fields: 'id,message' })
  }

  const createPost = async () => {
    await post('/me/feed', {
      message: 'Hello, world!',
    })
  }

  return (
    <div>
      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  )
}
```

### useRateLimit

Monitor Meta API rate limit status with visual indicators.

```typescript
import { useRateLimit } from '@/ui/hooks'

function RateLimitDisplay() {
  const {
    current,
    limit,
    percentage,
    status,
    timeUntilReset,
    isLoading,
  } = useRateLimit('/api/meta/rate-limit', {
    warningThreshold: 0.75,
    criticalThreshold: 0.9,
  })

  return (
    <div>
      <p>API Calls: {current} / {limit}</p>
      <p>Status: {status}</p> {/* 'safe' | 'warning' | 'critical' */}
      <p>Resets in: {timeUntilReset}</p>
    </div>
  )
}
```

### useOptimisticUpdate

Implement optimistic UI updates for better perceived performance.

```typescript
import { useOptimisticUpdate } from '@/ui/hooks'

function TodoList() {
  const { data, update, isOptimistic, isPending, error } = useOptimisticUpdate(
    [],
    {
      immediate: true,
      rollbackOn: 'error',
      timeout: 3000,
    }
  )

  const addTodo = async (text: string) => {
    const newTodo = { id: Date.now(), text }
    const optimisticData = [...data, newTodo]

    await update(optimisticData, async () => {
      const response = await fetch('/api/todos', {
        method: 'POST',
        body: JSON.stringify(newTodo),
      })
      return response.json()
    })
  }

  return (
    <div>
      {isOptimistic && <span>Saving...</span>}
      {isPending && <span>Processing...</span>}
      {error && <span>Error: {error.message}</span>}
      {/* Render todos */}
    </div>
  )
}
```

## Testing

All components have comprehensive unit tests with >90% coverage.

```bash
# Run UI component tests
npm run test:unit -- --testPathPattern=ui

# Watch mode for development
npm run test:watch -- --testPathPattern=ui
```

## Accessibility

All components follow WCAG 2.1 AA standards:

- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **Focus Indicators**: 2px solid border with high contrast
- **ARIA Labels**: Proper labels for icon-only buttons and complex components
- **Color Contrast**: Minimum 4.5:1 for normal text, 3:1 for large text
- **Screen Readers**: Comprehensive support with proper semantic HTML

## Dark Mode

All components support dark mode through design tokens:

```typescript
// Colors automatically adapt to theme
:root[data-theme="dark"] {
  --bg-primary: #1E1E1E;
  --text-primary: #E0E0E0;
  // ... (all tokens defined)
}
```

## Performance

- **Virtual Scrolling**: Lists >100 items use react-window
- **Lazy Loading**: Images load lazily with loading="lazy"
- **Optimistic Updates**: All user actions show immediate feedback
- **Debouncing**: Search inputs debounced by 300ms

## Component Guidelines

1. **Never use pure black (#000000)** - Use #1E1E1E for dark mode
2. **Minimum touch target 44x44px** for mobile accessibility
3. **Loading states required** for all async operations
4. **Error boundaries** around major components
5. **TypeScript interfaces** for all props
6. **Unit tests** with >90% coverage
7. **Accessibility audit** for each component
8. **Responsive behavior** (mobile, tablet, desktop)

## Adding New Components

1. Create component in appropriate directory (atoms/molecules/organisms)
2. Define TypeScript interface for props
3. Implement component with accessibility in mind
4. Write comprehensive unit tests
5. Add to index.ts for easy importing
6. Document in this README

## Resources

- [Atomic Design](https://atomicdesign.bradfrost.com/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Meta Graph API](https://developers.facebook.com/docs/graph-api/)
