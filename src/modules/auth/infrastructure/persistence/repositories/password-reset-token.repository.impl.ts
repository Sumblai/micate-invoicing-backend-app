import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import type { PasswordResetToken } from '../../../domain/entities/password-reset-token.entity.js';
import type { PasswordResetTokenRepository } from '../../../domain/repositories/password-reset-token.repository.js';
import { PasswordResetTokenPersistenceMapper } from '../mappers/password-reset-token.persistence.mapper.js';

/** Implementação Prisma do PasswordResetTokenRepository. */
@Injectable()
export class PasswordResetTokenRepositoryImpl
  implements PasswordResetTokenRepository
{
  constructor(private readonly prisma: PrismaService) {}

  async save(token: PasswordResetToken): Promise<void> {
    const data = PasswordResetTokenPersistenceMapper.toPersistence(token);
    await this.prisma.passwordReset.upsert({
      where: { id: token.id },
      create: { id: token.id, ...data },
      update: data,
    });
  }

  async findByTokenHash(tokenHash: string): Promise<PasswordResetToken | null> {
    const row = await this.prisma.passwordReset.findFirst({
      where: { tokenHash },
    });
    return row ? PasswordResetTokenPersistenceMapper.toDomain(row) : null;
  }

  async invalidateActive(userId: string): Promise<void> {
    await this.prisma.passwordReset.updateMany({
      where: { userId, usedAt: null },
      data: { usedAt: new Date() },
    });
  }
}

