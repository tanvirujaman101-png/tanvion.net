import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';

/**
 * Tanvion.net — Users Module (scaffold)
 *
 * In Phase 07 this will be replaced with the full Users bounded context
 * including Prisma repository, entity, and business logic.
 */
@Module({
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}