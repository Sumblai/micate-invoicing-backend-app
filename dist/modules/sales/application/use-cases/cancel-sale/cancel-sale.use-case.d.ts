import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import type { Sale } from '../../../domain/entities/sale.entity.js';
import { type SaleRepository } from '../../../domain/repositories/sale.repository.js';
import type { CancelSaleInput } from './cancel-sale.input.js';
export declare class CancelSaleUseCase implements UseCase<CancelSaleInput, Sale> {
    private readonly sales;
    private readonly unitOfWork;
    private readonly outbox;
    private readonly context;
    constructor(sales: SaleRepository, unitOfWork: UnitOfWorkPort, outbox: OutboxPort, context: AuthenticationContext);
    execute(input: CancelSaleInput): Promise<Sale>;
}
