import { Module, Global } from '@nestjs/common';
import { PrismaService } from './prisma.service';

/**
 * Tanvion.net — Prisma Module
 *
 * Provides the PrismaService globally for database access.
 * In Phase 07 this will be expanded with repositories and transactions.
 */
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}