I'll create a comprehensive prompt for Claude Code to build a production-ready Next.js application with hexagonal architecture. This prompt establishes the foundation for a scalable, maintainable system.

## Master Prompt for Claude Code

```markdown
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
```

## How to Use This Prompt with Claude Code

1. **Save this prompt** as `PROJECT_SPEC.md` in your project root

2. **Initialize with Claude Code**:
```bash
# Start Claude Code
claude-code

# First command to Claude Code:
"Read PROJECT_SPEC.md and implement Phase 1: Foundation Setup. Start with the project structure, Docker setup, and Makefile. Use TDD approach - write tests first for any business logic."
```

3. **Iterative Development**:
```bash
# After foundation is set:
"Now implement the first vertical slice: create a User entity with authentication use case, following the hexagonal architecture. Write tests first."

# For Meta integration:
"Setup the Meta SDK adapter structure in infrastructure/adapters/out/meta/ with proper port definitions in core/ports/out/"
```

4. **Key Commands for Claude Code**:
- Always reference the architecture rules from PROJECT_SPEC.md
- Ask it to write tests before implementation
- Request it to validate against SOLID principles
- Have it create GitHub Actions workflows incrementally
- Ask for Makefile commands as you need them

This prompt ensures Claude Code maintains high standards and follows best practices from day one. The hexagonal architecture allows for easy extension of Meta APIs and any other services without affecting core business logic.
