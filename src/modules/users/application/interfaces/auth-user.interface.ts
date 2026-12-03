/** Referência ao perfil, para o principal de autenticação. */
export interface AuthUserProfile {
  readonly id: string;
  readonly name: string;
  readonly permissions: string[];
}

/**
 * Principal de autenticção — modelo de leitura do utilizador autenticado.
 * Nunca contém o hash da palavra-passe.
 */
export interface AuthUser {
  readonly id: string;
  /** Empresa (tenant) a que o utilizador pertence — isolamento multi-empresa. */
  readonly companyId: string;
  readonly name: string;
  readonly email: string;
  readonly active: boolean;
  readonly profile: AuthUserProfile;
}
