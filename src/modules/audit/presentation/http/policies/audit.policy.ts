import { Policy, type PolicyBefore } from '@nestjs/authorization';
import type { AuthUser } from '../../../../users/application/interfaces/auth-user.interface.js';

/**
 * Política de auditoria — consulta do histórico de actividades.
 *
 * Permissões reconhecidas:
 * - `*`             → acesso total (bypass em before())
 * - `audit:view`    → consulta do trilho de auditoria
 * - `users:manage`  → gestão de utilizadores inclui consulta de auditoria
 */
@Policy()
export class AuditPolicy implements PolicyBefore<AuthUser> {
  before(user: AuthUser | null) {
    if (user && user.profile.permissions.includes('*')) return true;
  }

  view(user: AuthUser | null): boolean {
    return (
      !!user &&
      (user.profile.permissions.includes('audit:view') ||
        user.profile.permissions.includes('users:manage'))
    );
  }
}

