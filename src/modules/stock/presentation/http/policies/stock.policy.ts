import { Policy, type PolicyBefore } from '@nestjs/authorization';
import type { AuthUser } from '../../../../users/application/interfaces/auth-user.interface.js';

/**
 * Política de stock — gestão de movimentações, ajustes e níveis.
 *
 * Permissões reconhecidas:
 * - `*`             → acesso total (bypass em before())
 * - `stock:manage`  → registo de movimentações, ajustes e stock mínimo
 */
@Policy()
export class StockPolicy implements PolicyBefore<AuthUser> {
  before(user: AuthUser | null) {
    if (user && user.profile.permissions.includes('*')) return true;
  }

  manage(user: AuthUser | null): boolean {
    return !!user && user.profile.permissions.includes('stock:manage');
  }
}

