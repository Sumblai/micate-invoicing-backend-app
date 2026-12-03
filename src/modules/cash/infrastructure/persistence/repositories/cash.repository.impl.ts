import { Injectable } from '@nestjs/common';
import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import { Prisma } from '../../../../../generated/prisma/client.js';
import {
  CashRegister,
  type CashRegisterProps,
} from '../../../domain/entities/cash-register.entity.js';
import {
  CashRegisterStatus,
  type CashMovementKind,
} from '../../../domain/enums/cash-movement-kind.enum.js';
import {
  CASH_MOVEMENT_REPOSITORY,
  CASH_REGISTER_REPOSITORY,
  CashMovement,
  type CashMovementProps,
  type CashMovementRepository,
  type CashRegisterRepository,
} from '../../../domain/repositories/cash.repository.js';
import { CashAmount } from '../../../domain/entities/cash-register.entity.js';

/** Implementação Prisma do CashRegisterRepository. */
@Injectable()
export class CashRegisterRepositoryImpl implements CashRegisterRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findOpen(companyId: string): Promise<CashRegister | null> {
    const row = await this.prisma.cashRegister.findFirst({
      where: { status: 'OPEN', companyId },
      orderBy: { openedAt: 'desc' },
    });
    return row ? this.toDomain(row) : null;
  }

  async findById(id: string, companyId: string): Promise<CashRegister | null> {
    const row = await this.prisma.cashRegister.findFirst({ where: { id, companyId } });
    return row ? this.toDomain(row) : null;
  }

  async save(
    register: CashRegister,
    ctx: TransactionContext,
  ): Promise<void> {
    const tx = ctx.handle as Prisma.TransactionClient;
    const state = register.state;
    const data = {
      companyId: state.companyId,
      status: state.status,
      openedBy: state.openedBy,
      openedAt: state.openedAt,
      openingAmount: state.openingAmount.value,
      closingAmount: state.closingAmount?.value ?? null,
      closedAt: state.closedAt,
      closedBy: state.closedBy,
    };
    await tx.cashRegister.upsert({
      where: { id: register.id },
      create: { id: register.id, ...data },
      update: data,
    });
  }

  private toDomain(row: {
    id: string;
    companyId: string;
    status: string;
    openedBy: string;
    openedAt: Date;
    openingAmount: unknown;
    closingAmount: unknown;
    closedAt: Date | null;
    closedBy: string | null;
  }): CashRegister {
    const props: CashRegisterProps = {
      companyId: row.companyId,
      status: row.status as CashRegisterStatus,
      openedBy: row.openedBy,
      openedAt: row.openedAt,
      openingAmount: CashAmount.of(Number(row.openingAmount)),
      closingAmount:
        row.closingAmount === null
          ? null
          : CashAmount.of(Number(row.closingAmount)),
      closedAt: row.closedAt,
      closedBy: row.closedBy,
    };
    return CashRegister.rehydrate(props, row.id);
  }
}

/** Implementação Prisma do CashMovementRepository. */
@Injectable()
export class CashMovementRepositoryImpl implements CashMovementRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(movement: CashMovement, ctx: TransactionContext): Promise<void> {
    const tx = ctx.handle as Prisma.TransactionClient;
    const state = movement.state;
    try {
      await tx.cashMovement.create({
        data: {
          id: movement.id,
          companyId: state.companyId,
          registerId: state.registerId,
          kind: state.kind,
          amount: state.amount,
          description: state.description,
          referenceId: state.referenceId,
          userId: state.userId,
          createdAt: state.createdAt,
        },
      });
    } catch (error: unknown) {
      // Idempotência por referenceId único (reentregas de eventos de venda).
      if ((error as { code?: string })?.code === 'P2002') return;
      throw error;
    }
  }

  async findRecent(
    companyId: string,
    limit: number,
    offset: number,
    kind?: string,
  ): Promise<CashMovement[]> {
    const rows = await this.prisma.cashMovement.findMany({
      where: { companyId, ...(kind ? { kind } : {}) },
      orderBy: { createdAt: 'desc' },
      take: limit,
      skip: offset,
    });
    return rows.map((row) => this.toDomain(row));
  }

  async sumByKind(
    companyId: string,
    fromDate?: Date,
    toDate?: Date,
  ): Promise<Array<{ kind: string; total: number }>> {
    const dateFilter =
      fromDate || toDate
        ? {
            gte: fromDate,
            lte: toDate,
          }
        : undefined;
    const rows = await this.prisma.cashMovement.groupBy({
      by: ['kind'],
      where: { companyId, ...(dateFilter ? { createdAt: dateFilter } : {}) },
      _sum: { amount: true },
    });
    return rows.map((row) => ({
      kind: row.kind,
      total: Number(row._sum.amount ?? 0),
    }));
  }

  private toDomain(row: {
    id: string;
    companyId: string;
    registerId: string | null;
    kind: string;
    amount: unknown;
    description: string;
    referenceId: string | null;
    userId: string | null;
    createdAt: Date;
  }): CashMovement {
    const props: CashMovementProps = {
      companyId: row.companyId,
      registerId: row.registerId,
      kind: row.kind as CashMovementKind,
      amount: Number(row.amount),
      description: row.description,
      referenceId: row.referenceId,
      userId: row.userId,
      createdAt: row.createdAt,
    };
    return CashMovement.rehydrate(props, row.id);
  }
}

export const CashRegisterRepositoryProvider = {
  provide: CASH_REGISTER_REPOSITORY,
  useExisting: CashRegisterRepositoryImpl,
};

export const CashMovementRepositoryProvider = {
  provide: CASH_MOVEMENT_REPOSITORY,
  useExisting: CashMovementRepositoryImpl,
};

