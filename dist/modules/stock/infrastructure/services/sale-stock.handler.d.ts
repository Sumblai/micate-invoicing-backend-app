import type { DomainEventMessage } from '../../../../core/application/ports/event-bus.port.js';
import { type SaleRepository } from '../../../sales/domain/repositories/sale.repository.js';
import { RegisterStockMovementUseCase } from '../../application/use-cases/register-stock-movement/register-stock-movement.use-case.js';
export declare class SaleStockHandler {
    private readonly registerStockMovement;
    private readonly sales;
    private readonly logger;
    constructor(registerStockMovement: RegisterStockMovementUseCase, sales: SaleRepository);
    onSaleRegistered(event: DomainEventMessage): Promise<void>;
    onSaleCancelled(event: DomainEventMessage): Promise<void>;
    private saleLabel;
    private applyLines;
}
