import type { DomainEventMessage } from '../../../../core/application/ports/event-bus.port.js';
import { RegisterStockMovementUseCase } from '../../application/use-cases/register-stock-movement/register-stock-movement.use-case.js';
export declare class SaleStockHandler {
    private readonly registerStockMovement;
    private readonly logger;
    constructor(registerStockMovement: RegisterStockMovementUseCase);
    onSaleRegistered(event: DomainEventMessage): void;
    onSaleCancelled(event: DomainEventMessage): void;
    private applyLines;
}
