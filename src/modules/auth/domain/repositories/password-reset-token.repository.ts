import type { PasswordResetToken } from '../entities/password-reset-token.entity.js';

export const PASSWORD_RESET_TOKEN_REPOSITORY =
  'PASSWORD_RESET_TOKEN_REPOSITORY';

/** Porta do repositório de tokens de recuperação. */
export interface PasswordResetTokenRepository {
  save(token: PasswordResetToken): Promise<void>;
  findByTokenHash(tokenHash: string): Promise<PasswordResetToken | null>;
  invalidateActive(userId: string): Promise<void>;
}
