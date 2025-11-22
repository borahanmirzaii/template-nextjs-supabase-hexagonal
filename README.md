# Meta-Integrated Next.js Application

![Template](https://img.shields.io/badge/template-frontend-blue?style=flat-square)

> Next.js 14+ template with Hexagonal Architecture, Supabase backend, and Meta Developer SDK integration. Production-ready with TDD, CI/CD, and Docker support.

![Template](https://img.shields.io/badge/template-frontend-blue?style=flat-square)

A production-grade Next.js application built with Hexagonal Architecture, Supabase backend, and Meta Developer SDK integration foundation.

## Architecture

This project follows **Hexagonal Architecture** (Ports & Adapters) principles, ensuring:

- **Clean separation of concerns** between business logic and infrastructure
- **Framework independence** in the core domain
- **Testability** through dependency inversion
- **Maintainability** through clear architectural boundaries

## Tech Stack

- **Frontend**: Next.js 14+ (App Router), TypeScript, Tailwind CSS
- **Backend**: Supabase (Auth, Database, Realtime)
- **Architecture**: Hexagonal/Clean Architecture
- **Testing**: Jest, React Testing Library, Playwright (E2E)
- **CI/CD**: GitHub Actions, Vercel deployments
- **Container**: Docker, Docker Compose
- **Infrastructure**: Makefile automation, npm package manager

## Project Structure

```
project-root/
├── .docker/                 # Docker configurations
│   ├── development/        # Development Dockerfile
│   └── production/         # Production multi-stage Dockerfile
├── .github/                # GitHub configurations
│   ├── workflows/         # CI/CD pipelines
│   └── PULL_REQUEST_TEMPLATE.md
├── src/
│   ├── app/               # Next.js App Router
│   ├── core/              # Business Logic (Hexagonal Core)
│   │   ├── domain/        # Entities, Value Objects, Events
│   │   ├── application/   # Use Cases, Services
│   │   └── ports/         # Interface definitions
│   ├── infrastructure/    # Adapters & Implementation
│   │   ├── adapters/     # Port implementations
│   │   ├── config/       # Configuration
│   │   └── di/           # Dependency Injection
│   ├── shared/           # Shared utilities
│   │   ├── errors/       # Error definitions
│   │   ├── types/        # Common types
│   │   └── utils/        # Utility functions
│   └── tests/            # Test suites
│       ├── unit/
│       ├── integration/
│       └── e2e/
├── Makefile              # Development automation
└── docker-compose.yml    # Local development setup
```

## Getting Started

### Prerequisites

- Node.js 18+ or 20+
- npm or pnpm
- Docker and Docker Compose (optional, for containerized development)

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd meta-dev-nextjs-supa-hexa-claude
```

2. **Install dependencies**

```bash
npm install
# or
make install
```

3. **Setup environment variables**

```bash
cp .env.example .env.local
# Edit .env.local with your actual values
```

4. **Run development server**

```bash
npm run dev
# or
make dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Commands

### Development

```bash
make dev           # Start development server
make install       # Install dependencies
make clean         # Clean build artifacts
```

### Testing

```bash
make test          # Run all tests with coverage
make test-unit     # Run unit tests only
make test-integration  # Run integration tests
make test-e2e      # Run E2E tests
```

### Code Quality

```bash
make lint          # Run ESLint
make format        # Format code with Prettier
make type-check    # Run TypeScript type checking
make ci            # Run full CI pipeline locally
```

### Docker

```bash
make docker-build  # Build Docker images
make docker-up     # Start containers
make docker-down   # Stop containers
make docker-logs   # View container logs
make docker-clean  # Remove containers and volumes
```

### Deployment

```bash
make deploy-dev    # Deploy to development
make deploy-stage  # Deploy to staging
make deploy-prod   # Deploy to production
```

## Testing Strategy

This project follows **Test-Driven Development (TDD)** principles:

1. **Write tests first** before implementation
2. **Unit tests** for all domain logic (100% coverage target)
3. **Integration tests** for adapters and external services
4. **E2E tests** for critical user flows

Test naming convention: `should_ExpectedBehavior_When_StateUnderTest`

## Environment Variables

Create a `.env.local` file based on `.env.example`:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Meta Developer SDK
NEXT_PUBLIC_META_APP_ID=your_meta_app_id
META_APP_SECRET=your_meta_app_secret
META_ACCESS_TOKEN=your_meta_access_token
```

## Architecture Principles

### Hexagonal Architecture

- **Core Domain**: Contains business logic with zero external dependencies
- **Ports**: Interfaces defining contracts between core and infrastructure
- **Adapters**: Implementations of ports, handling external dependencies

### SOLID Principles

- **S**ingle Responsibility
- **O**pen/Closed
- **L**iskov Substitution
- **I**nterface Segregation
- **D**ependency Inversion

### Domain-Driven Design

- Rich domain models with business logic
- Value Objects for immutable concepts
- Entities with unique identity
- Domain Events for state changes
- Result type for error handling (no exceptions in domain)

## CI/CD Pipeline

Three environments with automated deployments:

- **Development**: Triggered on push to `develop` branch
- **Staging**: Triggered on push to `main` branch
- **Production**: Triggered on tag creation (`v*`)

Each pipeline runs:
1. Linting and type checking
2. Unit and integration tests
3. Build verification
4. E2E tests
5. Deployment

## Contributing

1. Create a feature branch from `develop`
2. Follow the commit convention (Conventional Commits)
3. Write tests first (TDD approach)
4. Ensure all tests pass: `make ci`
5. Submit a pull request

### Branch Naming

- `feature/` - New features
- `fix/` - Bug fixes
- `chore/` - Maintenance tasks
- `docs/` - Documentation updates

### Commit Convention

```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Format code
refactor: Refactor code
test: Add tests
chore: Update dependencies
```

## Quality Standards

- **Code Coverage**: Minimum 80% overall, 100% for business logic
- **TypeScript**: Strict mode enabled
- **Linting**: ESLint with TypeScript rules
- **Formatting**: Prettier with consistent style
- **Testing**: Jest + RTL + Playwright

## Health Check

Visit `/api/health` to check the application status:

```bash
curl http://localhost:3000/api/health
```

## Docker Development

For containerized development:

```bash
# Build and start containers
make docker-build
make docker-up

# View logs
make docker-logs

# Stop containers
make docker-down
```

## License

MIT

## Support

For issues and questions, please create an issue in the GitHub repository.

---

**Phase 1: Foundation Setup** - ✅ Complete

Next: **Phase 2: Core Architecture** - Implement domain entities, ports, and use cases
