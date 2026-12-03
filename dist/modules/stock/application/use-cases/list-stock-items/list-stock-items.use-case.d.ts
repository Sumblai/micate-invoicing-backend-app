import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import { type ProductRepository } from '../../../../catalog/index.js';
import type { StockItemView } from '../../interfaces/stock-view.interface.js';
import { type StockItemRepository } from '../../../domain/repositories/stock-item.repository.js';
export declare class ListStockItemsUseCase implements UseCase<void, StockItemView[]> {
    private readonly stockItems;
    private readonly products;
    private readonly context;
    constructor(stockItems: StockItemRepository, products: ProductRepository, context: AuthenticationContext);
    execute(): Promise<StockItemView[]>;
}
