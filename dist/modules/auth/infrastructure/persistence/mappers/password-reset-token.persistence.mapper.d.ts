import { PasswordResetToken } from '../../../domain/entities/password-reset-token.entity.js';
export interface PasswordResetTokenRow {
    id: string;
    userId: string;
    tokenHash: string;
    expiresAt: Date;
    usedAt: Date | null;
}
export declare class PasswordResetTokenPersistenceMapper {
    static toDomain(row: PasswordResetTokenRow): PasswordResetToken;
    static toPersistence(token: PasswordResetToken): Omit<PasswordResetTokenRow, 'id'>;
}
