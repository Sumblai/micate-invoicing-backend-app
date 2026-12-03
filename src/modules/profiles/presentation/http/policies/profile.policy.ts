import { Policy, type PolicyBefore } from '@nestjs/authorization';
import type { AuthUser } from '../../../../users/application/interfaces/auth-user.interface.js';

/**
 * Política de perfis — gestão de perfis e permissões (RBAC).
 *
 * Permissões reconhecidas:
 * - `*`             → acesso total (bypass em before())
 * - `users:manage`  → gestão de utilizadores e perfis
 */
@Policy()
export class ProfilePolicy implements PolicyBefore<AuthUser> {
  before(user: AuthUser | null) {
    if (user && user.profile.permissions.includes('*')) return true;
  }

  manage(user: AuthUser | null): boolean {
    return !!user && user.profile.permissions.includes('users:manage');
  }
}
