import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { Sale } from '../../../domain/entities/sale.entity.js';
import { type SaleRepository } from '../../../domain/repositories/sale.repository.js';
export interface FindSaleByIdInput {
    readonly id: string;
    readonly companyId?: string;
}
export declare class FindSaleByIdUseCase implements UseCase<FindSaleByIdInput, Sale> {
    private readonly sales;
    private readonly context;
    constructor(sales: SaleRepository, context: AuthenticationContext);
    execute(input: FindSaleByIdInput): Promise<Sale>;
}
