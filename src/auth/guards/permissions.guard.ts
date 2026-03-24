import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY } from '../decorators/permissions.decorator';
import { JwtPayload } from '../types/jwt-payload.type';

@Injectable()
export class PermissionsGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        const requiredPermissions = this.reflector.getAllAndOverride<string[]>(PERMISSIONS_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);

        // Sem @RequirePermissions → rota é livre (mas ainda protegida por JWT)
        if (!requiredPermissions || requiredPermissions.length === 0) return true;

        const request = context.switchToHttp().getRequest();
        const user: JwtPayload = request.user;

        if (!user) throw new ForbiddenException('Usuário não autenticado');

        // ADMINISTRADOR tem acesso total — bypass otimizado
        if (user.perfil === 'ADMINISTRADOR') return true;

        const hasAll = requiredPermissions.every((perm) =>
            user.permissions.includes(perm),
        );

        if (!hasAll) {
            throw new ForbiddenException(
                `Acesso negado. Permissão(ões) necessária(s): ${requiredPermissions.join(', ')}`,
            );
        }

        return true;
    }
}
