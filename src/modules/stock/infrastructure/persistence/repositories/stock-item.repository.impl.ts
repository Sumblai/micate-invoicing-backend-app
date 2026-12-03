import { Injectable } from '@nestjs/common';
import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import { Prisma } from '../../../../../generated/prisma/client.js';
import type { StockItem } from '../../../domain/entities/stock-item.entity.js';
import type { StockItemRepository } from '../../../domain/repositories/stock-item.repository.js';
import { StockItemPersistenceMapper } from '../mappers/stock-item.persistence.mapper.js';

/** Implementação Prisma do StockItemRepository. */
@Injectable()
export class StockItemRepositoryImpl implements StockItemRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string, companyId: string): Promise<StockItem | null> {
    const row = await this.prisma.stockItem.findFirst({ where: { id, companyId } });
    return row ? StockItemPersistenceMapper.toDomain(row) : null;
  }

  async findByProductId(productId: string, companyId: string): Promise<StockItem | null> {
    const row = await this.prisma.stockItem.findFirst({
      where: { productId, companyId },
    });
    return row ? StockItemPersistenceMapper.toDomain(row) : null;
  }

  async findAll(companyId: string): Promise<StockItem[]> {
    const rows = await this.prisma.stockItem.findMany({
      where: { companyId },
      orderBy: { updatedAt: 'desc' },
    });
    return rows.map((row) => StockItemPersistenceMapper.toDomain(row));
  }

  async save(item: StockItem, ctx: TransactionContext): Promise<void> {
    const tx = ctx.handle as Prisma.TransactionClient;
    const data = StockItemPersistenceMapper.toPersistence(item);
    await tx.stockItem.upsert({
      where: { id: item.id },
      create: { id: item.id, ...data },
      update: data,
    });
  }
}
