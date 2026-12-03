import {
  PasswordResetToken,
  type PasswordResetTokenProps,
} from '../../../domain/entities/password-reset-token.entity.js';

export interface PasswordResetTokenRow {
  id: string;
  userId: string;
  tokenHash: string;
  expiresAt: Date;
  usedAt: Date | null;
}

/** Mapper — linha da BD ↔ entidade de domínio. */
export class PasswordResetTokenPersistenceMapper {
  static toDomain(row: PasswordResetTokenRow): PasswordResetToken {
    return PasswordResetToken.rehydrate(
      {
        userId: row.userId,
        tokenHash: row.tokenHash,
        expiresAt: row.expiresAt,
        usedAt: row.usedAt,
      },
      row.id,
    );
  }

  static toPersistence(
    token: PasswordResetToken,
  ): Omit<PasswordResetTokenRow, 'id'> {
    const state: PasswordResetTokenProps = token.state;
    return {
      userId: state.userId,
      tokenHash: state.tokenHash,
      expiresAt: state.expiresAt,
      usedAt: state.usedAt,
    };
  }
}
