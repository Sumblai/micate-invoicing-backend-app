import { Injectable } from '@nestjs/common';
import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import { Prisma } from '../../../../../generated/prisma/client.js';
import type { MovementFilter } from '../../../application/interfaces/movement-filter.interface.js';
import type { StockMovement } from '../../../domain/entities/stock-movement.entity.js';
import type { StockMovementRepository } from '../../../domain/repositories/stock-movement.repository.js';
import { StockMovementPersistenceMapper } from '../mappers/stock-movement.persistence.mapper.js';

/** Implementação Prisma do StockMovementRepository (histórico imutável). */
@Injectable()
export class StockMovementRepositoryImpl implements StockMovementRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(movement: StockMovement, ctx: TransactionContext): Promise<void> {
    const tx = ctx.handle as Prisma.TransactionClient;
    const state = movement.state;
    try {
      await tx.stockMovement.create({
        data: {
          id: movement.id,
          companyId: state.companyId,
          productId: state.productId,
          type: state.type,
          quantity: state.quantity.value,
          reason: state.reason,
          referenceId: state.referenceId,
          userId: state.userId,
          createdAt: state.createdAt,
        },
      });
    } catch (error: unknown) {
      // Idempotência: violação única (referenceId, productId, type) significa
      // que o movimento já foi registado (reentrega do evento) — ignorar.
      const code = (error as { code?: string })?.code;
      if (code === 'P2002') return;
      throw error;
    }
  }

  async findAll(companyId: string, filter?: MovementFilter): Promise<StockMovement[]> {
    const rows = await this.prisma.stockMovement.findMany({
      where: {
        companyId,
        ...(filter?.productId ? { productId: filter.productId } : {}),
        ...(filter?.type ? { type: filter.type } : {}),
        ...(filter?.fromDate || filter?.toDate
          ? {
              createdAt: {
                ...(filter.fromDate ? { gte: filter.fromDate } : {}),
                ...(filter.toDate ? { lte: filter.toDate } : {}),
              },
            }
          : {}),
      },
      orderBy: { createdAt: 'desc' },
    });
    return rows.map((row) => StockMovementPersistenceMapper.toDomain(row));
  }
}
