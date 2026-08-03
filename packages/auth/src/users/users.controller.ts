import { Controller, Get, Param } from '@nestjs/common';
import { UsersService } from './users.service';

/**
 * Tanvion.net — Users Controller (scaffold)
 *
 * In Phase 07 this will be replaced with the full Users bounded context.
 */
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get(':id')
  async findById(@Param('id') _id: string) {
    return { message: 'Users endpoint scaffolded for Phase 07' };
  }
}