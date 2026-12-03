import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import { ListSalesUseCase } from '../../../../sales/application/use-cases/list-sales/list-sales.use-case.js';
import { type CashMovementRepository, type CashRegisterRepository } from '../../../domain/repositories/cash.repository.js';
export interface CashSummaryInput {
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
export declare class GetCashSummaryUseCase implements UseCase<CashSummaryInput, CashSummaryResult> {
    private readonly registers;
    private readonly movements;
    private readonly listSales;
    private readonly context;
    constructor(registers: CashRegisterRepository, movements: CashMovementRepository, listSales: ListSalesUseCase, context: AuthenticationContext);
    execute(input: CashSummaryInput): Promise<CashSummaryResult>;
}
