import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { FindProductByIdUseCase } from '../../../../catalog/application/use-cases/find-product-by-id/find-product-by-id.use-case.js';
import { type StockItemRepository } from '../../../domain/repositories/stock-item.repository.js';
import { type StockMovementRepository } from '../../../domain/repositories/stock-movement.repository.js';
import type { AdjustStockInput } from './adjust-stock.input.js';
export interface AdjustStockResult {
    readonly movementId: string | null;
    readonly resultingQuantity: number;
    readonly difference: number;
}
export declare class AdjustStockUseCase implements UseCase<AdjustStockInput, AdjustStockResult> {
    private readonly stockItems;
    private readonly stockMovements;
    private readonly unitOfWork;
    private readonly outbox;
    private readonly ids;
    private readonly findProductById;
    private readonly context;
    constructor(stockItems: StockItemRepository, stockMovements: StockMovementRepository, unitOfWork: UnitOfWorkPort, outbox: OutboxPort, ids: IdGeneratorPort, findProductById: FindProductByIdUseCase, context: AuthenticationContext);
    execute(input: AdjustStockInput): Promise<AdjustStockResult>;
}
