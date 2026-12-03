import type { AuthUser } from '../../../users/application/interfaces/auth-user.interface.js';

/**
 * Declaração do tipo de utilizador do @nestjs/authentication.
 * `@CurrentUser()`, `AuthenticationContext` e os providers seguem este tipo.
 */
declare module '@nestjs/authentication' {
  interface AuthenticationTypes {
    user: AuthUser;
    refreshTokens: false;
  }
}

export type { AuthUser };
