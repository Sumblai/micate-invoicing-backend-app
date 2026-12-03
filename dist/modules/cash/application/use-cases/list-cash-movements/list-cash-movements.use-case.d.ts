import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import { CashMovement, type CashMovementRepository } from '../../../domain/repositories/cash.repository.js';
export interface ListCashMovementsInput {
    readonly companyId?: string;
    readonly page?: number;
    readonly limit?: number;
    readonly kind?: string;
}
export declare class ListCashMovementsUseCase implements UseCase<ListCashMovementsInput, CashMovement[]> {
    private readonly movements;
    private readonly context;
    constructor(movements: CashMovementRepository, context: AuthenticationContext);
    execute(input: ListCashMovementsInput): Promise<CashMovement[]>;
}
