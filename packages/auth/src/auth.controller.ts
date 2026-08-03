import { Controller, Post, Body, UseGuards, Request, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalStrategy } from './strategies/local.strategy';
import { JwtStrategy } from './strategies/jwt.strategy';
import { Public } from './decorators/public.decorator';
import { LoginDto, RefreshTokenDto } from './dto';

/**
 * Tanvion.net — Authentication Controller
 *
 * Exposes login, refresh, and logout endpoints.
 */
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @UseGuards(LocalStrategy)
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Request() req, @Body() _dto: LoginDto) {
    // In Phase 07 this will properly extract validated user from req.user
    return { message: 'Login endpoint scaffolded for Phase 07' };
  }

  @Public()
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refresh(@Body() _dto: RefreshTokenDto) {
    return { message: 'Refresh endpoint scaffolded for Phase 07' };
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  async logout() {
    return { message: 'Logout endpoint scaffolded for Phase 07' };
  }
}