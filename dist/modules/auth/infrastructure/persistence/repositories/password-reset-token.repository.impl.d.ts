import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import type { PasswordResetToken } from '../../../domain/entities/password-reset-token.entity.js';
import type { PasswordResetTokenRepository } from '../../../domain/repositories/password-reset-token.repository.js';
export declare class PasswordResetTokenRepositoryImpl implements PasswordResetTokenRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    save(token: PasswordResetToken): Promise<void>;
    findByTokenHash(tokenHash: string): Promise<PasswordResetToken | null>;
    invalidateActive(userId: string): Promise<void>;
}
