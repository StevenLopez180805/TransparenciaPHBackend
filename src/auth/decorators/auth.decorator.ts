import { applyDecorators, UseGuards } from '@nestjs/common';

import { Role } from '../../user/types';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { RolesGuard } from '../guards/roles.guard';
import { Roles } from './roles.decorator';

/**
 * Blinda una ruta (o controlador completo) exigiendo un JWT válido.
 * Si se pasan roles, además restringe el acceso a esos roles.
 *
 * @example
 * ＠Auth()                 // sólo requiere estar autenticado
 * ＠Auth(Role.ADMIN)       // sólo ADMIN
 * ＠Auth(Role.ADMIN, Role.USER)
 */
export function Auth(...roles: Role[]) {
  return applyDecorators(
    Roles(...roles),
    UseGuards(JwtAuthGuard, RolesGuard),
  );
}
