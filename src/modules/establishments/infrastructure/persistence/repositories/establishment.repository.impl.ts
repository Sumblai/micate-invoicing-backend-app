import { Injectable } from '@nestjs/common';
import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import { Prisma } from '../../../../../generated/prisma/client.js';
import type { Establishment } from '../../../domain/entities/establishment.entity.js';
import type { EstablishmentRepository } from '../../../domain/repositories/establishment.repository.js';
import { EstablishmentPersistenceMapper } from '../mappers/establishment.persistence.mapper.js';

/** Implementação Prisma do EstablishmentRepository. */
@Injectable()
export class EstablishmentRepositoryImpl implements EstablishmentRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<Establishment | null> {
    const row = await this.prisma.establishment.findUnique({ where: { id } });
    return row ? EstablishmentPersistenceMapper.toDomain(row) : null;
  }

  async findByCode(
    companyId: string,
    code: string,
  ): Promise<Establishment | null> {
    const row = await this.prisma.establishment.findUnique({
      where: { companyId_code: { companyId, code } },
    });
    return row ? EstablishmentPersistenceMapper.toDomain(row) : null;
  }

  async findAll(companyId: string): Promise<Establishment[]> {
    const rows = await this.prisma.establishment.findMany({
      where: { companyId },
      orderBy: { createdAt: 'asc' },
    });
    return rows.map((row) => EstablishmentPersistenceMapper.toDomain(row));
  }

  async save(
    establishment: Establishment,
    ctx: TransactionContext,
  ): Promise<void> {
    const tx = ctx.handle as Prisma.TransactionClient;
    const data = EstablishmentPersistenceMapper.toPersistence(establishment);
    await tx.establishment.upsert({
      where: { id: establishment.id },
      create: {
        id: establishment.id,
        ...data,
        createdAt: establishment.state.createdAt,
      },
      update: data,
    });
  }
}

