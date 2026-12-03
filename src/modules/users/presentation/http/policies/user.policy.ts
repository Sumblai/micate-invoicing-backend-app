import { Policy, type PolicyBefore } from '@nestjs/authorization';
import type { AuthUser } from '../../../application/interfaces/auth-user.interface.js';

/**
 * Política de utilizadores — RBAC baseado em permissões do perfil.
 *
 * Permissões reconhecidas:
 * - `*`             → acesso total (bypass em before())
 * - `users:manage`  → gestão de utilizadores
 */
@Policy()
export class UserPolicy implements PolicyBefore<AuthUser> {
  before(user: AuthUser | null) {
    if (user && user.profile.permissions.includes('*')) return true;
  }

  manage(user: AuthUser | null): boolean {
    return !!user && user.profile.permissions.includes('users:manage');
  }
}
