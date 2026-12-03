import { Inject, Injectable } from '@nestjs/common';
import {
  AuthenticationRegistry,
  JwtBearerProvider,
  type JwtClaims,
} from '@nestjs/authentication';
import {
  USER_REPOSITORY,
  type AuthUser,
  type UserRepository,
} from '../../../users/index.js';

/**
 * Provider de autenticação por Bearer JWT.
 *
 * `validate()` corre em TODOS os pedidos e carrega o utilizador actual
 * (incluindo o perfil/permissões): uma alteração de perfil ou uma
 * desactivação tem efeito imediato, sem confiar em claims do token.
 */
@Injectable()
export class JwtAuth extends JwtBearerProvider<AuthUser> {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerProvider(this, { order: 1 });
  }

  async validate({ sub }: JwtClaims): Promise<AuthUser | null> {
    if (!sub) return null;
    const user = await this.users.findAuthUserById(sub);
    return user && user.active ? user : null;
  }
}
