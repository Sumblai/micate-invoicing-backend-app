import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import { ListSalesUseCase } from '../../../../sales/application/use-cases/list-sales/list-sales.use-case.js';
import { SaleStatus } from '../../../../sales/domain/enums/payment-method.enum.js';
import { CashMovementKind } from '../../../domain/enums/cash-movement-kind.enum.js';
import {
  CASH_MOVEMENT_REPOSITORY,
  CASH_REGISTER_REPOSITORY,
  type CashMovementRepository,
  type CashRegisterRepository,
} from '../../../domain/repositories/cash.repository.js';

export interface CashSummaryInput {
  /** Empresa (tenant) — fornecido pelo handler; no request vem do utilizador. */
  readonly companyId?: string;
  readonly fromDate?: Date;
  readonly toDate?: Date;
}

export interface CashSummaryResult {
  readonly registerOpen: boolean;
  readonly totalRevenue: number;
  readonly totalSales: number;
  readonly totalExpenses: number;
  readonly totalCashOut: number;
  readonly cashBalance: number;
  readonly estimatedGrossProfit: number;
  readonly saleCount: number;
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Use Case — resumo financeiro do caixa da empresa:
 * receitas, despesas, saldo de caixa, lucro bruto estimado (vendas −
 * despesas registadas) e contagem de vendas.
 */
@Injectable()
export class GetCashSummaryUseCase
  implements UseCase<CashSummaryInput, CashSummaryResult>
{
  constructor(
    @Inject(CASH_REGISTER_REPOSITORY)
    private readonly registers: CashRegisterRepository,
    @Inject(CASH_MOVEMENT_REPOSITORY)
    private readonly movements: CashMovementRepository,
    private readonly listSales: ListSalesUseCase,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: CashSummaryInput): Promise<CashSummaryResult> {
    const companyId = input.companyId ?? this.context.requireUser().companyId;
    const [sums, sales, open] = await Promise.all([
      this.movements.sumByKind(companyId, input.fromDate, input.toDate),
      this.listSales.execute({ fromDate: input.fromDate, toDate: input.toDate }),
      this.registers.findOpen(companyId),
    ]);
    const total = (kind: CashMovementKind): number =>
      sums.find((s) => s.kind === kind)?.total ?? 0;

    const completedSales = sales.filter(
      (sale) => sale.state.status === SaleStatus.COMPLETED,
    );
    const totalSales = round2(
      completedSales.reduce((sum, sale) => sum + sale.state.total.value, 0),
    );
    const totalExpenses = total(CashMovementKind.EXPENSE);

    return {
      registerOpen: open !== null,
      totalRevenue: round2(
        total(CashMovementKind.REVENUE) + total(CashMovementKind.SALE_IN),
      ),
      totalSales,
      totalExpenses,
      totalCashOut: total(CashMovementKind.CASH_OUT),
      cashBalance: round2(
        total(CashMovementKind.REVENUE) +
          total(CashMovementKind.CASH_IN) +
          total(CashMovementKind.SALE_IN) -
          totalExpenses -
          total(CashMovementKind.CASH_OUT),
      ),
      estimatedGrossProfit: round2(totalSales - totalExpenses),
      saleCount: completedSales.length,
    };
  }
}
