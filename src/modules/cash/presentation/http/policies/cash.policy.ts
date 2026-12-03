import { Policy, type PolicyBefore } from '@nestjs/authorization';
import type { AuthUser } from '../../../../users/application/interfaces/auth-user.interface.js';

/**
 * Política do caixa — operação financeira.
 *
 * Permissões reconhecidas:
 * - `*`             → acesso total (bypass em before())
 * - `cash:manage`   → abertura/fecho, despesas, receitas e sangrias
 */
@Policy()
export class CashPolicy implements PolicyBefore<AuthUser> {
  before(user: AuthUser | null) {
    if (user && user.profile.permissions.includes('*')) return true;
  }

  manage(user: AuthUser | null): boolean {
    return !!user && user.profile.permissions.includes('cash:manage');
  }
}

