import { Injectable } from '@nestjs/common';
import type { User } from './user.entity';

/**
 * Tanvion.net — Users Service (scaffold)
 *
 * In Phase 07 this will be replaced with the full Users bounded context
 * including Prisma repository, entity, and business logic.
 */
@Injectable()
export class UsersService {
  async findById(_id: string): Promise<User | null> {
    return null;
  }

  async findByEmail(_email: string): Promise<User | null> {
    return null;
  }

  async validateUser(_email: string, _password: string): Promise<User | null> {
    return null;
  }
}