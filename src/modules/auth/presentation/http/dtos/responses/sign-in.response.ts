/** Response — utilizador autenticado (nunca inclui o hash da palavra-passe). */
export interface AuthUserResponse {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly active: boolean;
  readonly profile: {
    readonly id: string;
    readonly name: string;
    readonly permissions: string[];
  };
}

/** Response — resultado do sign-in (token de acesso). */
export interface SignInResponse {
  readonly user: AuthUserResponse;
  readonly accessToken: string;
  readonly expiresIn: number;
}

/** Response — pedido de recuperação de palavra-passe. */
export interface PasswordResetResponse {
  readonly message: string;
  readonly token?: string;
}
