import { Policy, type PolicyBefore } from '@nestjs/authorization';
import type { AuthUser } from '../../../../users/application/interfaces/auth-user.interface.js';

/**
 * Política da empresa — gestão de dados fiscais e estabelecimentos.
 *
 * Permissões reconhecidas:
 * - `*`              → acesso total (bypass em before())
 * - `company:manage` → configurar empresa e gerir estabelecimentos
 */
@Policy()
export class CompanyPolicy implements PolicyBefore<AuthUser> {
  before(user: AuthUser | null) {
    if (user && user.profile.permissions.includes('*')) return true;
  }

  manage(user: AuthUser | null): boolean {
    return !!user && user.profile.permissions.includes('company:manage');
  }
}

