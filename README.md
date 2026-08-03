# TANVION.NET — Enterprise ISP Management Platform

**Production-grade ISP management platform built around the Fiber Digital Twin Engine.**

## What is Tanvion.net?

Tanvion.net is a commercial, enterprise-grade ISP management platform designed for scale (100,000+ customers, 50,000+ ONUs, 500+ OLTs). Its core differentiator is the **Fiber Digital Twin Engine** — a graph-based representation of the entire physical fiber network that enables instant forward/reverse tracing and fiber cut impact analysis.

## Key Features

- **Fiber Digital Twin Engine** — Graph-based fiber network model (Office → Core → TZ → Joint → Splitter → Port → Customer)
- **Fiber Cut Impact Analysis** — Instantly determine affected customers, equipment, revenue, and repair routes
- **GIS Network Map** — PostGIS-powered fiber route mapping with Leaflet/Google Maps
- **Realtime Operations Center** — Socket.IO push for ONU/PPPoE/traffic/alarm/notification updates every 5–10s
- **Enterprise Back Office** — CRM, Billing, Finance, Inventory, Ticketing, Reports, Analytics
- **Field Engineer App** — React Native Expo app with GPS, camera, QR scanner, offline sync

## Tech Stack

| Layer | Technology |
|---|---|
| **Monorepo** | Nx |
| **Backend** | NestJS (API + Worker) |
| **Frontend** | Next.js 14 (App Router) |
| **Mobile** | React Native Expo |
| **Database** | PostgreSQL + PostGIS |
| **Cache** | Redis |
| **Queues** | BullMQ |
| **Realtime** | Socket.IO |
| **ORM** | Prisma |
| **Language** | TypeScript (strict mode) |

## Project Structure

```
tanvion-platform/
├── apps/
│   ├── api/           # NestJS API backend
│   ├── web/           # Next.js admin portal
│   ├── worker/        # NestJS background worker
│   ├── mobile/        # React Native Expo field app
│   ├── docs/          # Storybook documentation
│   └── admin-tools/   # Scripts, seeders, maintenance
├── packages/
│   ├── ui/            # Design tokens, component contracts
│   ├── types/         # Shared TypeScript types
│   ├── config/        # NestJS ConfigModule (Zod-validated)
│   ├── auth/          # JWT, guards, decorators
│   ├── sdk/           # Axios API client
│   ├── map/           # Map provider abstraction
│   ├── network/       # Network utilities
│   ├── logger/        # Pino structured logger
│   ├── validation/    # Zod schemas
│   └── shared/        # Constants, helpers
├── prisma/            # Database schema
├── infrastructure/    # Docker, Nginx, CI/CD
└── docs/              # Architecture docs
```

## Quick Start

### Prerequisites

- Node.js 20+
- npm 9+
- Docker & Docker Compose
- PostgreSQL 16+ with PostGIS
- Redis 7+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/tanvion-platform.git
cd tanvion-platform

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start infrastructure (PostgreSQL, Redis)
npm run docker:up

# Run database migrations
npm run db:migrate

# Start all apps in development
npm run dev
```

### Development

```bash
# Start API only
npm run dev:api

# Start Web only
npm run dev:web

# Start Worker only
npm run dev:worker

# Run lint
npm run lint

# Run tests
npm run test

# Build all
npm run build
```

## Documentation

- [Project Vision](docs/PROJECT_VISION.md)
- [Installation Guide](docs/INSTALLATION.md)
- [Development Guide](docs/DEVELOPMENT.md)
- [Architecture Docs](docs/ARCHITECTURE.md)

## License

UNLICENSED — Proprietary software. All rights reserved.

---

**Tanvion.net** — Enterprise ISP Management Platform