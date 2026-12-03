import { Policy, type PolicyBefore } from '@nestjs/authorization';
import type { AuthUser } from '../../../../users/application/interfaces/auth-user.interface.js';

/**
 * Política do catálogo — gestão de produtos e categorias.
 *
 * Permissões reconhecidas:
 * - `*`              → acesso total (bypass em before())
 * - `catalog:manage` → gestão de produtos e categorias
 */
@Policy()
export class CatalogPolicy implements PolicyBefore<AuthUser> {
  before(user: AuthUser | null) {
    if (user && user.profile.permissions.includes('*')) return true;
  }

  manage(user: AuthUser | null): boolean {
    return !!user && user.profile.permissions.includes('catalog:manage');
  }
}

