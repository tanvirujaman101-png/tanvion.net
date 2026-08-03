import { Global, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigService } from '@tanvion/config';
import { Logger } from '@tanvion/logger';
import { AuthService } from './auth.service';
import { JwtStrategy } from './strategies/jwt.strategy';
import { LocalStrategy } from './strategies/local.strategy';
import { AuthController } from './auth.controller';
import { UsersModule } from './users/users.module';
import { RolesGuard } from './guards/roles.guard';
import { PermissionsGuard } from './guards/permissions.guard';
import { Public } from './decorators/public.decorator';
import { CurrentUser } from './decorators/current-user.decorator';
import { RequirePermissions } from './decorators/require-permissions.decorator';

/**
 * Tanvion.net — Global Authentication Module
 *
 * Provides JWT authentication, Passport strategies, guards, and decorators
 * for the entire platform. Import this module in any app that needs auth.
 */
@Global()
@Module({
  imports: [
    PassportModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.jwtSecret,
        signOptions: {
          expiresIn: config.jwtExpiresIn,
        },
      }),
    }),
    UsersModule,
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, LocalStrategy, Logger, RolesGuard, PermissionsGuard],
  exports: [
    AuthService,
    JwtModule,
    PassportModule,
    RolesGuard,
    PermissionsGuard,
    Public,
    CurrentUser,
    RequirePermissions,
  ],
})
export class AuthModule {}