import { Injectable } from '@nestjs/common';
import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import { Prisma } from '../../../../../generated/prisma/client.js';
import type { SaleFilter } from '../../../application/interfaces/sale-filter.interface.js';
import type { Sale } from '../../../domain/entities/sale.entity.js';
import type { SaleRepository } from '../../../domain/repositories/sale.repository.js';
import { SalePersistenceMapper } from '../mappers/sale.persistence.mapper.js';

const SALE_INCLUDE = {
  lines: { orderBy: { id: 'asc' } },
} as const;

/**
 * Implementação Prisma do SaleRepository.
 * O `number` é gerado pela sequência da BD no INSERT (não é enviado).
 */
@Injectable()
export class SaleRepositoryImpl implements SaleRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string, companyId: string): Promise<Sale | null> {
    const row = await this.prisma.sale.findFirst({
      where: { id, companyId },
      include: SALE_INCLUDE,
    });
    return row ? SalePersistenceMapper.toDomain(row) : null;
  }

  async findByNumber(number: number, companyId: string): Promise<Sale | null> {
    const row = await this.prisma.sale.findFirst({
      where: { number, companyId },
      include: SALE_INCLUDE,
    });
    return row ? SalePersistenceMapper.toDomain(row) : null;
  }

  async findAll(companyId: string, filter?: SaleFilter): Promise<Sale[]> {
    const rows = await this.prisma.sale.findMany({
      where: {
        companyId,
        ...(filter?.operatorId ? { operatorId: filter.operatorId } : {}),
        ...(filter?.fromDate || filter?.toDate
          ? {
              createdAt: {
                ...(filter.fromDate ? { gte: filter.fromDate } : {}),
                ...(filter.toDate ? { lte: filter.toDate } : {}),
              },
            }
          : {}),
      },
      include: SALE_INCLUDE,
      orderBy: { createdAt: 'desc' },
    });
    return rows.map((row) => SalePersistenceMapper.toDomain(row));
  }

  async save(sale: Sale, ctx: TransactionContext): Promise<void> {
    const tx = ctx.handle as Prisma.TransactionClient;
    const state = sale.state;

    const lineData = state.lines.map((line) => ({
      productId: line.productId,
      productCode: line.productCode,
      description: line.description,
      quantity: line.quantity.value,
      unitPrice: line.unitPrice.value,
      discountPercentage: line.discountPercentage.value,
      lineTotal: line.lineTotal.value,
    }));

    const existing = await tx.sale.findUnique({ where: { id: sale.id } });
    if (!existing) {
      await tx.sale.create({
        data: {
          id: sale.id,
          companyId: state.companyId,
          operatorId: state.operatorId,
          customerId: state.customerId,
          status: state.status,
          subtotal: state.subtotal.value,
          discountTotal: state.discountTotal.value,
          total: state.total.value,
          paymentMethod: state.paymentMethod,
          amountPaid: state.amountPaid.value,
          changeGiven: state.changeGiven.value,
          createdAt: state.createdAt,
          lines: { create: lineData },
        },
      });
      return;
    }

    await tx.sale.update({
      where: { id: sale.id },
      data: {
        status: state.status,
        subtotal: state.subtotal.value,
        discountTotal: state.discountTotal.value,
        total: state.total.value,
        paymentMethod: state.paymentMethod,
        amountPaid: state.amountPaid.value,
        changeGiven: state.changeGiven.value,
      },
    });
  }
}
