import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: string[]) => (target: any, key?: any, descriptor?: any) => {
  if (descriptor) {
    descriptor.value = (...args: any[]) => {
      const req = args[0]?.req || args[1]?.req;
      if (req?.user) {
        const userRoles = req.user.roles || [];
        const hasRole = roles.some((role) => userRoles.includes(role));
        if (!hasRole) {
          throw new ForbiddenException('You do not have permission to access this resource');
        }
      }
      return descriptor.value?.(...args);
    };
    return descriptor;
  }
  return (target: any, key: any, descriptor: any) => {
    const metadataKey = ROLES_KEY;
    const existingRoles = Reflector.get(metadataKey, target) || [];
    Reflector.defineMetadata(metadataKey, [...existingRoles, ...roles], target);
    return target;
  };
};

/**
 * Tanvion.net — Roles Guard
 *
 * Protects routes by requiring the authenticated user to have at least
 * one of the specified roles.
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();
    if (!user || !user.roles) {
      throw new ForbiddenException('You do not have permission to access this resource');
    }

    const hasRole = requiredRoles.some((role) => user.roles.includes(role));
    if (!hasRole) {
      throw new ForbiddenException('You do not have permission to access this resource');
    }

    return true;
  }
}