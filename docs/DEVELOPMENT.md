# Tanvion.net — Development Guide

## Development Workflow

### Monorepo Commands

```bash
# Install all dependencies
npm install

# Run lint across all projects
npm run lint

# Run tests across all projects
npm run test

# Build all projects
npm run build

# Typecheck all projects
npm run typecheck
```

### App-Specific Commands

```bash
# API (NestJS)
npm run dev:api        # Start API in watch mode
npm run build:api      # Build API only
npm run lint:api       # Lint API only
npm run test:api       # Test API only

# Web (Next.js)
npm run dev:web        # Start web dev server on port 4200
npm run build:web      # Build web for production
npm run lint:web       # Lint web only

# Worker (NestJS)
npm run dev:worker     # Start worker in watch mode
npm run build:worker   # Build worker only

# Mobile (Expo)
npm run start:mobile   # Start Expo dev server
npm run android:mobile # Run on Android
npm run ios:mobile     # Run on iOS
```

## Architecture Principles

### Clean Architecture

All backend code follows Clean Architecture with four layers:

```
apps/api/src/
├── domain/           # Entities, value objects, domain events
├── application/      # Use cases, services, DTOs
├── infrastructure/   # Database, external APIs, implementations
└── presentation/     # Controllers, gateways, decorators
```

### Domain-Driven Design (DDD)

- **Bounded Contexts**: Each domain (Auth, Customer, Billing, Fiber, etc.) is isolated
- **Aggregate Roots**: Each context has clear aggregate roots
- **Domain Events**: Events are used for inter-context communication
- **Repositories**: All data access goes through repository interfaces

### SOLID Principles

- **Single Responsibility**: Each class/module has one reason to change
- **Open/Closed**: Open for extension, closed for modification
- **Liskov Substitution**: Subtypes must be substitutable for base types
- **Interface Segregation**: Small, focused interfaces
- **Dependency Inversion**: Depend on abstractions, not concretions

## Code Standards

### TypeScript

- **Strict mode**: All projects use `strict: true`
- **No `any`**: Avoid `any` type; use `unknown` if necessary
- **Explicit return types**: All functions must have explicit return types
- **Interface over type**: Prefer `interface` for object shapes

### Naming Conventions

| Type | Convention | Example |
|---|---|---|
| Files | kebab-case | `user.service.ts` |
| Classes | PascalCase | `UserService` |
| Functions/Methods | camelCase | `findById()` |
| Constants | UPPER_SNAKE_CASE | `MAX_RETRIES` |
| Interfaces | PascalCase with `I` prefix | `IUserRepository` |
| Types | PascalCase | `UserStatus` |
| Enums | PascalCase | `UserRole` |

### NestJS Conventions

- **Modules**: One module per feature/bounded context
- **Providers**: Services, repositories, guards, decorators
- **Controllers**: REST controllers or WebSocket gateways
- **DTOs**: Use class-validator for validation
- **Pipes**: Use class-validator pipes globally

### Database Conventions

- **Table names**: snake_case plural (e.g., `fiber_cables`)
- **Column names**: snake_case (e.g., `created_at`)
- **Indexes**: Named `idx_{table}_{column}`
- **Foreign keys**: Named `fk_{table}_{referenced_table}`
- **Primary keys**: `id` (CUID)

## Git Workflow

### Branch Naming

```
feature/TANVION-123-user-authentication
bugfix/TANVION-456-fix-login-redirect
hotfix/TANVION-789-critical-security-patch
release/v1.2.0
```

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(auth): add JWT refresh token support
fix(billing): correct invoice calculation
docs(api): update endpoint documentation
refactor(fiber): extract fiber tracing logic
test(auth): add unit tests for login
chore(deps): update dependencies
```

### Pull Request Process

1. Create feature branch from `develop`
2. Make changes with clear, atomic commits
3. Run `npm run lint && npm run test`
4. Open PR with description and linked issue
5. Wait for CI to pass
6. Request review from team
7. Merge after approval

## Testing Strategy

### Unit Tests

- All services and utilities must have unit tests
- Use Jest for all testing
- Mock external dependencies
- Aim for 80%+ coverage

### Integration Tests

- Test API endpoints with supertest
- Test database operations with test database
- Test external API integrations with mocks

### E2E Tests

- Test critical user flows
- Run against staging environment
- Use Playwright or Cypress

## Performance Guidelines

### Database

- Use indexes for all frequently queried columns
- Use PostGIS spatial indexes for geospatial queries
- Avoid N+1 queries (use Prisma `include`)
- Use connection pooling (PgBouncer for production)

### API

- Use caching (Redis) for frequently accessed data
- Implement rate limiting
- Use pagination for large datasets
- Compress responses (gzip)

### Frontend

- Lazy load routes and components
- Optimize images and assets
- Use CDN for static assets
- Implement service workers for offline support

## Security Guidelines

### Authentication & Authorization

- Use JWT with short expiry (15 minutes)
- Use refresh tokens with longer expiry (7 days)
- Store passwords with bcrypt (cost factor 12+)
- Implement rate limiting on auth endpoints

### Data Protection

- Never log sensitive data (passwords, tokens, PII)
- Use HTTPS everywhere in production
- Validate all input with Zod schemas
- Sanitize user input to prevent XSS

### API Security

- Implement CORS properly
- Use Helmet.js for security headers
- Validate Content-Type
- Implement request size limits

## Deployment

### Environments

- **Development**: Local Docker Compose
- **Staging**: Docker Compose on staging server
- **Production**: Docker Swarm or Kubernetes

### Deployment Process

1. Merge to `main` triggers CI/CD
2. CI runs lint, test, build
3. Docker images are built and pushed
4. Deployment to staging
5. Automated tests on staging
6. Manual approval for production
7. Deployment to production
8. Health checks and monitoring

## Monitoring & Observability

### Logging

- Structured JSON logging with Pino
- Correlation IDs for request tracing
- Log levels: error, warn, info, debug

### Metrics

- API response times
- Database query times
- Queue job processing times
- System resources (CPU, memory)

### Alerts

- API down
- Database connection lost
- Redis connection lost
- High error rate
- Queue backlog

## Contributing

1. Read the [Architecture Documentation](../docs/ARCHITECTURE.md)
2. Follow the [Code Standards](#code-standards)
3. Write tests for all changes
4. Update documentation
5. Submit PR with clear description

## Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [PostGIS Documentation](https://postgis.net/documentation)
- [Socket.IO Documentation](https://socket.io/docs)
- [React Native Documentation](https://reactnative.dev/docs)