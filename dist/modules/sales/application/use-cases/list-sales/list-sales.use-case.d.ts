import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { Sale } from '../../../domain/entities/sale.entity.js';
import type { SaleFilter } from '../../interfaces/sale-filter.interface.js';
import { type SaleRepository } from '../../../domain/repositories/sale.repository.js';
export declare class ListSalesUseCase implements UseCase<SaleFilter, Sale[]> {
    private readonly sales;
    private readonly context;
    constructor(sales: SaleRepository, context: AuthenticationContext);
    execute(filter?: SaleFilter): Promise<Sale[]>;
}
