import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import { type ProductRepository } from '../../../../catalog/index.js';
import type { StockMovementView } from '../../interfaces/stock-view.interface.js';
import { type StockMovementRepository } from '../../../domain/repositories/stock-movement.repository.js';
import type { ListStockMovementsInput } from './list-stock-movements.input.js';
export declare class ListStockMovementsUseCase implements UseCase<ListStockMovementsInput, StockMovementView[]> {
    private readonly stockMovements;
    private readonly products;
    private readonly context;
    constructor(stockMovements: StockMovementRepository, products: ProductRepository, context: AuthenticationContext);
    execute(input: ListStockMovementsInput): Promise<StockMovementView[]>;
}
