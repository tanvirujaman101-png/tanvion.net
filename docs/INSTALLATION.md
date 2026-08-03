# Tanvion.net — Installation Guide

## Prerequisites

Before installing Tanvion.net, ensure you have the following installed:

- **Node.js** 20.x or higher
- **npm** 9.x or higher
- **Docker** 24.x or higher
- **Docker Compose** 2.x or higher
- **Git** 2.x or higher

## Step 1: Clone the Repository

```bash
git clone https://github.com/your-org/tanvion-platform.git
cd tanvion-platform
```

## Step 2: Install Dependencies

```bash
npm install
```

This will install all dependencies for the monorepo, including all apps and packages.

## Step 3: Environment Configuration

```bash
# Copy the example environment file
cp .env.example .env

# Edit the .env file with your settings
# Minimum required changes:
# - DATABASE_URL (if using external PostgreSQL)
# - REDIS_URL (if using external Redis)
# - JWT_SECRET (generate a secure random string)
# - JWT_REFRESH_SECRET (generate another secure random string)
```

### Environment Variables

See `.env.example` for the complete list of environment variables. Key variables:

| Variable | Description | Default |
|---|---|---|
| `NODE_ENV` | Environment mode | `development` |
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://tanvion:tanvion_dev_password@localhost:5432/tanvion` |
| `REDIS_URL` | Redis connection string | `redis://localhost:6379` |
| `JWT_SECRET` | JWT signing secret | **Required** |
| `JWT_REFRESH_SECRET` | Refresh token signing secret | **Required** |
| `API_PORT` | API server port | `3000` |
| `WEB_PORT` | Web app port | `4200` |
| `WORKER_PORT` | Worker server port | `3100` |

## Step 4: Start Infrastructure

```bash
# Start PostgreSQL + PostGIS + Redis
npm run docker:up

# Verify services are running
docker compose -f infrastructure/docker/docker-compose.yml ps
```

You should see:
- `tanvion-postgres` (healthy)
- `tanvion-redis` (healthy)

## Step 5: Database Setup

```bash
# Generate Prisma client
npm run db:generate

# Run migrations (Phase 05+ will have actual migrations)
npm run db:migrate:dev

# Optional: Seed database (Phase 07+)
npm run db:seed
```

## Step 6: Start Development Servers

```bash
# Start all apps (API + Web + Worker)
npm run dev

# Or start individually:
npm run dev:api    # API on http://localhost:3000
npm run dev:web    # Web on http://localhost:4200
npm run dev:worker # Worker on http://localhost:3100
```

## Step 7: Verify Installation

```bash
# Check API health
curl http://localhost:3000/api/v1/health

# Check database health
curl http://localhost:3000/api/v1/health/db

# Check Redis health
curl http://localhost:3000/api/v1/health/redis

# Access web portal
open http://localhost:4200
```

## Docker-only Setup (No Local Node.js)

If you prefer to run everything in Docker:

```bash
# Build all Docker images
npm run docker:build

# Start all services
npm run docker:up

# View logs
docker compose -f infrastructure/docker/docker-compose.yml logs -f
```

## Troubleshooting

### Port Already in Use

If ports 3000, 4200, or 3100 are already in use, modify the `.env` file:

```bash
API_PORT=3001
WEB_PORT=4201
WORKER_PORT=3101
```

### Database Connection Issues

Ensure PostgreSQL is running and accessible:

```bash
# Test connection
docker compose -f infrastructure/docker/docker-compose.yml exec postgres pg_isready -U tanvion

# Check logs
docker compose -f infrastructure/docker/docker-compose.yml logs postgres
```

### Redis Connection Issues

```bash
# Test connection
docker compose -f infrastructure/docker/docker-compose.yml exec redis redis-cli ping

# Should return: PONG
```

### Permission Issues (Linux/macOS)

```bash
# Fix PostgreSQL volume permissions
sudo chown -R 999:999 infrastructure/docker/data/postgres
```

## Next Steps

- Read the [Development Guide](DEVELOPMENT.md)
- Explore the [Architecture Documentation](../docs/ARCHITECTURE.md)
- Review the [Project Vision](../docs/PROJECT_VISION.md)

## Support

For issues and questions, please open an issue on GitHub.