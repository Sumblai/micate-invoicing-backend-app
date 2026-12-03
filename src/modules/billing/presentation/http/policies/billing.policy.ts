import { Policy, type PolicyBefore } from '@nestjs/authorization';
import type { AuthUser } from '../../../../users/application/interfaces/auth-user.interface.js';

/**
 * Política do motor fiscal — emissão e gestão de documentos fiscais.
 *
 * Permissões reconhecidas:
 * - `*`               → acesso total (bypass em before())
 * - `billing:manage`  → emissão, rectificação, séries e SAF-T
 */
@Policy()
export class BillingPolicy implements PolicyBefore<AuthUser> {
  before(user: AuthUser | null) {
    if (user && user.profile.permissions.includes('*')) return true;
  }

  manage(user: AuthUser | null): boolean {
    return !!user && user.profile.permissions.includes('billing:manage');
  }
}

