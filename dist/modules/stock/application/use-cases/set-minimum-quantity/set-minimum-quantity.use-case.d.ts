import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { FindProductByIdUseCase } from '../../../../catalog/application/use-cases/find-product-by-id/find-product-by-id.use-case.js';
import { type StockItemRepository } from '../../../domain/repositories/stock-item.repository.js';
import type { SetMinimumQuantityInput } from './set-minimum-quantity.input.js';
export declare class SetMinimumQuantityUseCase implements UseCase<SetMinimumQuantityInput, void> {
    private readonly stockItems;
    private readonly unitOfWork;
    private readonly outbox;
    private readonly ids;
    private readonly findProductById;
    private readonly context;
    constructor(stockItems: StockItemRepository, unitOfWork: UnitOfWorkPort, outbox: OutboxPort, ids: IdGeneratorPort, findProductById: FindProductByIdUseCase, context: AuthenticationContext);
    execute(input: SetMinimumQuantityInput): Promise<void>;
}
