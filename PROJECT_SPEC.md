# Project: Meta-Integrated Next.js Application with Hexagonal Architecture

## Project Overview
Build a production-grade Next.js application with:
- Hexagonal (Ports & Adapters) architecture
- Meta Developer SDK integration foundation
- Supabase backend
- Multi-environment CI/CD pipeline (dev/stage/prod)
- Docker containerization with OrbStack
- Comprehensive testing strategy
- Event-driven architecture with domain-driven design

## Technical Stack
- **Frontend**: Next.js 14+ (App Router), TypeScript, Tailwind CSS
- **Backend**: Supabase (Auth, Database, Realtime)
- **Architecture**: Hexagonal/Clean Architecture
- **Testing**: Jest, React Testing Library, Playwright (E2E), Supertest (API)
- **CI/CD**: GitHub Actions, Vercel deployments
- **Container**: Docker, OrbStack (Mac)
- **Infrastructure**: Makefile automation, pnpm package manager

## Project Structure
```
project-root/
├── .docker/
│   ├── development/
│   └── production/
├── .github/
│   ├── workflows/
│   │   ├── dev.yml
│   │   ├── staging.yml
│   │   └── production.yml
│   └── PULL_REQUEST_TEMPLATE.md
├── src/
│   ├── app/                    # Next.js App Router
│   ├── core/                   # Business Logic (Hexagonal Core)
│   │   ├── domain/             # Entities, Value Objects
│   │   │   ├── entities/
│   │   │   ├── value-objects/
│   │   │   └── events/
│   │   ├── application/        # Use Cases / Application Services
│   │   │   ├── use-cases/
│   │   │   ├── services/
│   │   │   └── dto/
│   │   └── ports/              # Interfaces (Contracts)
│   │       ├── in/             # Driving Ports (Use Case Interfaces)
│   │       └── out/            # Driven Ports (Repository/Service Interfaces)
│   ├── infrastructure/         # Adapters Implementation
│   │   ├── adapters/
│   │   │   ├── in/            # Driving Adapters (Controllers, GraphQL)
│   │   │   │   ├── rest/
│   │   │   │   └── graphql/
│   │   │   └── out/           # Driven Adapters (Repos, External Services)
│   │   │       ├── persistence/
│   │   │       │   └── supabase/
│   │   │       ├── meta/      # Meta API adapters
│   │   │       └── services/
│   │   ├── config/
│   │   └── di/                # Dependency Injection Container
│   ├── shared/
│   │   ├── errors/
│   │   ├── types/
│   │   └── utils/
│   ├── ui/                      # UI Components (Atomic Design)
│   │   ├── tokens/              # Design tokens
│   │   │   ├── colors.ts
│   │   │   ├── typography.ts
│   │   │   ├── spacing.ts
│   │   │   └── shadows.ts
│   │   ├── atoms/               # Basic components
│   │   ├── molecules/           # Combined components
│   │   ├── organisms/           # Complex components
│   │   ├── templates/           # Page templates
│   │   └── hooks/               # Custom React hooks
│   │       ├── useMetaAPI.ts
│   │       ├── useRateLimit.ts
│   │       └── useOptimisticUpdate.ts
│   └── tests/
│       ├── unit/
│       ├── integration/
│       └── e2e/
├── scripts/
├── docker-compose.yml
├── Makefile
└── package.json
```

## Core Requirements

### 1. Hexagonal Architecture Rules
- **Core domain** must have ZERO dependencies on external frameworks
- All external dependencies communicate through ports (interfaces)
- Adapters implement ports and handle framework-specific code
- Use dependency injection for loose coupling
- Domain events for decoupled communication

### 2. Testing Strategy (TDD)
- Write tests BEFORE implementation
- Unit tests for all domain logic (100% coverage target)
- Integration tests for adapters
- E2E tests for critical user flows
- Test naming: `should_ExpectedBehavior_When_StateUnderTest`
- Use test doubles (mocks, stubs) for external dependencies

### 3. Git Workflow
- Feature branch workflow with protection rules
- Branch naming: `feature/`, `fix/`, `chore/`, `docs/`
- Commit convention: Conventional Commits (feat, fix, docs, style, refactor, test, chore)
- PR requires: passing tests, code review, no conflicts
- Squash and merge strategy for clean history
- Automated versioning with semantic-release

### 4. SOLID Principles
- **S**: Single Responsibility - Each class/module has one reason to change
- **O**: Open/Closed - Open for extension, closed for modification
- **L**: Liskov Substitution - Derived classes must be substitutable
- **I**: Interface Segregation - Many specific interfaces over general ones
- **D**: Dependency Inversion - Depend on abstractions, not concretions

### 5. Domain-Driven Design
- Rich domain models with business logic
- Value Objects for immutable concepts
- Entities with unique identity
- Aggregates to maintain consistency
- Domain Events for state changes
- Ubiquitous language in code

### 6. Event-Driven Architecture
- Domain events for state changes
- Event bus for decoupled communication
- Event sourcing for audit trails (optional)
- CQRS pattern where applicable
- Async event handlers

## Implementation Tasks

### Phase 1: Foundation Setup
1. Initialize Next.js project with TypeScript
2. Setup Docker environment with multi-stage builds
3. Configure Makefile with all automation commands
4. Setup Supabase client with environment configs
5. Implement dependency injection container
6. Setup testing infrastructure (Jest, RTL, Playwright)
7. Configure GitHub Actions workflows for all environments
8. Setup pre-commit hooks (Husky, lint-staged)

### Phase 2: Core Architecture
1. Implement base domain entities and value objects
2. Create port interfaces (repositories, services)
3. Setup event bus and domain events
4. Implement first use case with TDD
5. Create Supabase adapters
6. Setup Meta SDK adapter structure
7. Implement error handling strategy

### Phase 3: Meta Integration Foundation
1. Create Meta authentication adapter
2. Implement Meta Graph API port and adapter
3. Setup webhook handlers for Meta events
4. Create Meta SDK initialization service
5. Implement rate limiting and retry logic

## Makefile Commands Required
```makefile
# Development
make dev           # Start development environment
make test          # Run all tests
make test-unit     # Run unit tests
make test-e2e      # Run E2E tests
make lint          # Run linters
make format        # Format code

# Docker
make docker-build  # Build Docker images
make docker-up     # Start containers
make docker-down   # Stop containers
make docker-logs   # View logs

# Deployment
make deploy-dev    # Deploy to development
make deploy-stage  # Deploy to staging
make deploy-prod   # Deploy to production

# Database
make db-migrate    # Run migrations
make db-seed       # Seed database
make db-reset      # Reset database

# Utilities
make clean         # Clean build artifacts
make install       # Install dependencies
make generate      # Generate types/code
```

## Environment Variables Structure
```env
# .env.local (development)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_META_APP_ID=
META_APP_SECRET=
META_ACCESS_TOKEN=

# Vercel environment variables (set in dashboard)
VERCEL_TOKEN=
GITHUB_TOKEN=
```

## Quality Standards
1. **Code Coverage**: Minimum 80% overall, 100% for business logic
2. **Performance**: Core Web Vitals all green
3. **Security**: OWASP Top 10 compliance
4. **Accessibility**: WCAG 2.1 AA compliance
5. **Documentation**: JSDoc for public APIs, README for setup
6. **Code Quality**: ESLint, Prettier, TypeScript strict mode

## GitHub Actions Workflow Structure
- **Dev**: On push to develop branch
- **Staging**: On push to main branch
- **Production**: On tag creation (v*)
- Each workflow: lint → test → build → deploy
- Matrix testing for Node versions
- Parallel job execution where possible

## Initial Implementation Priority
1. Setup project structure and Docker environment
2. Implement one complete vertical slice (one use case end-to-end)
3. Setup CI/CD pipeline with all environments
4. Add Meta SDK foundation (authentication ready)
5. Complete test coverage for the vertical slice

## Success Criteria
- All tests passing (unit, integration, E2E)
- Docker containers running successfully
- Successful deployment to all three environments
- Meta SDK initialized and ready for extension
- Clean architecture boundaries maintained
- No coupling between core domain and frameworks

## Additional Notes
- Use factory pattern for creating domain objects
- Implement Result type for error handling (no exceptions in domain)
- Use UUID for all entity IDs
- Implement audit fields (createdAt, updatedAt, createdBy)
- Setup structured logging with correlation IDs
- Implement health checks endpoint
- Use feature flags for gradual rollouts

Start by creating the project structure and implementing the first vertical slice using TDD. Every piece of code should be tested first, then implemented. Maintain clean architecture boundaries at all times.

---

## UI/UX Architecture Requirements

### Component Library Structure (Atomic Design)

#### Atoms (Basic Elements)

**Buttons:**
- **Variants**: Primary (#3B82F6), Secondary (#10B981), Tertiary, Ghost
- **Sizes**: Small (32px), Medium (40px), Large (48px)
- **States**: Default, Hover (0.95x scale), Active, Disabled, Loading (with spinner)
- **Accessibility**: Minimum 44x44px touch target for mobile

**Form Inputs:**
- **Height**: 48px minimum for mobile accessibility
- **Features**: Floating labels, error states, success states
- **Validation**: Real-time feedback with debounce (300ms)

**Icons:**
- **Interface Icons**: 24x24px standard size
- **Platform Logos**:
  - Facebook: #1877F2
  - Instagram: Linear gradient (#833AB4 → #FD1D1D → #F77737)
  - WhatsApp: #25D366

#### Molecules (Combined Components)

**Post Card:**
```typescript
interface PostCardProps {
  thumbnail: string;
  caption: string; // Max 2 lines with ellipsis
  platforms: Platform[];
  scheduleTime: Date;
  status: 'draft' | 'scheduled' | 'published' | 'failed';
}

// Visual States:
// - Draft: Gray border (#E5E7EB)
// - Scheduled: Blue border (#3B82F6)
// - Published: Green border (#10B981)
// - Failed: Red border (#EF4444)
```

**Metric Card:**
```typescript
interface MetricCardProps {
  kpiName: string;
  value: number;
  sparklineData: number[];
  percentChange: number;
  comparisonPeriod: string;
}
```

**Notification Toast:**
```typescript
interface ToastProps {
  icon: ReactNode;
  title: string;
  description: string;
  actions?: Action[];
  position: 'bottom-right' | 'top-right';
  autoDismiss: boolean;
  duration: 4000 | 6000; // 4s for success, 6s for info
}
```

#### Organisms (Complex Components)

**Post Composer:**
```typescript
interface PostComposerProps {
  // Left Panel: Media Upload
  onMediaUpload: (files: File[]) => void;
  mediaPreview: MediaFile[];

  // Center Panel: Caption Editor
  caption: string;
  onCaptionChange: (text: string) => void;
  characterLimits: Record<Platform, number>;

  // Right Panel: Publishing Options
  platforms: Platform[];
  scheduleTime?: Date;
  optimalTimeSuggestions: TimeSlot[];
}
```

**Unified Inbox:**
```typescript
interface UnifiedInboxProps {
  // Left Sidebar: Conversation List
  conversations: Conversation[];
  platformFilter: Platform[];

  // Center: Thread View
  activeThread: Thread;
  sentimentAnalysis: 'positive' | 'neutral' | 'negative';

  // Right: User Context
  userProfile: UserProfile;
  internalNotes: Note[];
}
```

**Calendar View:**
```typescript
interface CalendarViewProps {
  view: 'month' | 'week' | 'day';
  posts: ScheduledPost[];
  onDragDrop: (postId: string, newDate: Date) => void;
  colorCoding: 'platform' | 'status' | 'pillar';
  showOptimalTimes: boolean;
}
```

### Performance Requirements

```typescript
// Virtualization Configuration
interface VirtualizationConfig {
  itemHeight: number; // Fixed or dynamic
  bufferSize: 5; // Items to render outside viewport
  threshold: 100; // Minimum items before virtualizing
}

// Target: <200ms render for 500+ items using react-window

// Optimistic UI Updates
interface OptimisticUpdate<T> {
  immediate: boolean; // Show change instantly
  rollbackOn: 'error' | 'timeout';
  timeout: 3000; // ms before considering failed
  onSuccess?: (data: T) => void;
  onError?: (error: Error) => void;
}
```

### Dark Mode Implementation

```scss
// Color tokens for dark mode
:root[data-theme="dark"] {
  --bg-primary: #1E1E1E; // Not pure black
  --bg-surface: #2D2D2D;
  --bg-elevated: #3D3D3D;
  --text-primary: #E0E0E0;
  --text-secondary: #A0A0A0;
  --text-tertiary: #6B7280;
  --border: #3F3F3F;
  --border-hover: #4F4F4F;
}

// Contrast ratios: 4.5:1 minimum for AA compliance
// Large text (18px+): 3:1 minimum
```

### Meta API UI Patterns

```typescript
// Rate Limit Visualization
interface RateLimitDisplay {
  current: number;
  limit: number;
  resetTime: Date;
  warningThreshold: 0.75; // Show warning at 75%
  criticalThreshold: 0.9; // Show critical at 90%
}

// Permission Scope UI
interface PermissionRequest {
  scope: string;
  displayName: string;
  reason: string; // Plain language explanation
  riskLevel: 'low' | 'medium' | 'high';
  required: boolean;
}

// Visual indicators:
// - Low risk: Green badge
// - Medium risk: Yellow badge
// - High risk: Red badge with warning icon
```

### Accessibility Requirements

**Keyboard Navigation:**
- All interactive elements must be keyboard accessible
- Focus indicators: 2px solid border with high contrast
- Skip links for navigation bypass
- Logical tab order

**Screen Readers:**
- ARIA labels for icon-only buttons
- Live region announcements for toasts
- Descriptive alt text for images
- Form field labels properly associated

**Color & Contrast:**
- Minimum 4.5:1 contrast ratio for normal text
- Minimum 3:1 for large text (18px+)
- Don't rely on color alone for information
- Focus indicators visible in all themes

### UI Implementation Phases

#### Phase 1: Core MVP (Weeks 1-4)

**1. Basic Post Composer**
- Single platform support (Facebook first)
- Image/video upload with preview
- Character counter per platform
- Basic scheduling

**2. Calendar View**
- Monthly grid with scheduled posts
- Color coding by status
- Basic drag-to-reschedule
- Thumbnail previews

**3. Dashboard**
- 4-6 KPI cards with sparklines
- Top performing content grid (3x3)
- Engagement timeline chart
- Date range selector

**4. Meta Account Connection**
- OAuth flow with permission explanations
- Token refresh handling
- Rate limit display
- Connection status indicator

#### Phase 2: Multi-Platform (Weeks 5-8)

**1. Multi-Platform Composer**
- Platform-specific tabs
- First comment scheduling (Instagram)
- Optimal posting time suggestions
- Platform-specific validation

**2. Unified Inbox**
- Consolidate FB, IG, WhatsApp messages
- Sentiment analysis badges
- Saved replies for FAQs
- Message threading

**3. Advanced Calendar**
- Weekly timeline view
- Best times heatmap overlay
- Bulk operations (copy, delete, reschedule)
- Export functionality

#### Phase 3: Team & Scale (Weeks 9-12)

**1. Team Collaboration**
- Role-based access (Admin, Editor, Viewer)
- Approval workflows
- Internal notes on conversations
- Activity log

**2. Advanced Analytics**
- Custom report builder
- Competitor benchmarking
- Audience demographics visualization
- Export to CSV/PDF

**3. AI Features**
- Content suggestions based on history
- Auto-hashtag generation
- Caption optimization
- Sentiment analysis

### Testing Requirements for UI

```typescript
// Visual Regression Testing
test('Post composer renders correctly', async ({ page }) => {
  await page.goto('/compose');
  await expect(page).toHaveScreenshot('composer-default.png', {
    maxDiffPixels: 100
  });
});

// Accessibility Testing
test('Calendar is keyboard navigable', async ({ page }) => {
  await page.goto('/calendar');
  await page.keyboard.press('Tab');
  const firstCell = page.locator('[data-testid="calendar-cell"]').first();
  await expect(firstCell).toBeFocused();
});

// Performance Testing
test('Dashboard loads under 2 seconds', async ({ page }) => {
  const startTime = Date.now();
  await page.goto('/dashboard');
  await page.waitForLoadState('networkidle');
  const loadTime = Date.now() - startTime;
  expect(loadTime).toBeLessThan(2000);
});

// Interaction Testing
test('Post card drag and drop works', async ({ page }) => {
  await page.goto('/calendar');
  const post = page.locator('[data-testid="post-card"]').first();
  const targetCell = page.locator('[data-testid="calendar-cell"]').nth(5);

  await post.dragTo(targetCell);
  await expect(targetCell).toContainText('Post Title');
});
```

### Critical UI Implementation Rules

1. **Never use pure black (#000000)** - Use #1E1E1E for dark mode backgrounds
2. **Minimum touch target 44x44px** for mobile (iOS HIG requirement)
3. **Loading states required** for all async operations (skeleton screens preferred)
4. **Error boundaries** around each major component to prevent full page crashes
5. **Optimistic updates** for all user actions to improve perceived performance
6. **Virtual scrolling** for lists >100 items to maintain 60fps
7. **Debounce search inputs** by 300ms to reduce API calls
8. **Auto-save drafts** every 30 seconds to prevent data loss
9. **Progressive enhancement** - core functionality works without JS
10. **Mobile-first responsive design** - start with mobile, scale up

### Design Token Structure

```typescript
// colors.ts
export const colors = {
  brand: {
    primary: '#3B82F6',
    secondary: '#10B981',
    tertiary: '#8B5CF6',
  },
  platform: {
    facebook: '#1877F2',
    instagram: '#E4405F',
    whatsapp: '#25D366',
  },
  status: {
    draft: '#6B7280',
    scheduled: '#3B82F6',
    published: '#10B981',
    failed: '#EF4444',
  },
  semantic: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },
};

// typography.ts
export const typography = {
  fontFamily: {
    sans: 'Inter, system-ui, sans-serif',
    mono: 'JetBrains Mono, monospace',
  },
  fontSize: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem', // 30px
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
};

// spacing.ts
export const spacing = {
  0: '0',
  1: '0.25rem',   // 4px
  2: '0.5rem',    // 8px
  3: '0.75rem',   // 12px
  4: '1rem',      // 16px
  6: '1.5rem',    // 24px
  8: '2rem',      // 32px
  12: '3rem',     // 48px
  16: '4rem',     // 64px
};
```

### Component Implementation Order

Start with these components in this exact order:

1. **Design Tokens** - Establish the foundation
2. **Button Atom** - Most reused component
3. **Input Atom** - Forms foundation
4. **Post Card Molecule** - Reused throughout app
5. **Calendar Organism** - Complex interaction patterns
6. **Dashboard Organism** - Data visualization patterns

Each component must have:
- TypeScript interface
- Unit tests (>90% coverage)
- Storybook story (for visual testing)
- Accessibility audit
- Dark mode support
- Responsive behavior (mobile, tablet, desktop)
