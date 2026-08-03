import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

export const PERMISSIONS_KEY = 'permissions';
export const RequirePermissions = (...permissions: string[]) =>
  (target: any, key?: any, descriptor?: any) => {
    const metadataKey = PERMISSIONS_KEY;
    const existingPermissions = Reflector.get(metadataKey, target) || [];
    Reflector.defineMetadata(metadataKey, [...existingPermissions, ...permissions], target);
    return target;
  };

/**
 * Tanvion.net — Permissions Guard
 *
 * Protects routes by requiring the authenticated user to have all of the
 * specified permissions.
 */
@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions = this.reflector.getAllAndOverride<string[]>(PERMISSIONS_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();
    if (!user || !user.permissions) {
      throw new ForbiddenException('You do not have permission to access this resource');
    }

    const hasAllPermissions = requiredPermissions.every((permission) =>
      user.permissions.includes(permission),
    );

    if (!hasAllPermissions) {
      throw new ForbiddenException('You do not have permission to access this resource');
    }

    return true;
  }
}