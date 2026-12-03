import { Policy, type PolicyBefore } from '@nestjs/authorization';
import type { AuthUser } from '../../../../users/application/interfaces/auth-user.interface.js';

/**
 * Política de vendas — operação do POS e cancelamentos.
 *
 * Permissões reconhecidas:
 * - `*`              → acesso total (bypass em before())
 * - `sales:register` → finalizar vendas no POS
 * - `sales:manage`   → cancelar vendas e gestão
 */
@Policy()
export class SalePolicy implements PolicyBefore<AuthUser> {
  before(user: AuthUser | null) {
    if (user && user.profile.permissions.includes('*')) return true;
  }

  register(user: AuthUser | null): boolean {
    return (
      !!user &&
      (user.profile.permissions.includes('sales:register') ||
        user.profile.permissions.includes('sales:manage'))
    );
  }

  manage(user: AuthUser | null): boolean {
    return !!user && user.profile.permissions.includes('sales:manage');
  }
}
