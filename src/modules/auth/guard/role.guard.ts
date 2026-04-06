import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/role.decorator';
import { Role } from '../enums/role.enum';
import { JwtPayload } from '../interfaces/jwt-payload.interface';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }
    const { user }: { user: JwtPayload } = context.switchToHttp().getRequest();
    // Nếu không tìm thấy hoặc người dùng không có trường roles, từ chối truy cập
    if (!user || !user.roles) {
      throw new ForbiddenException('Access denied');
    }
    return requiredRoles.some((role) => user.roles?.includes(role));
  }
}
