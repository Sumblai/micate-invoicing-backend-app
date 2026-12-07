import type { DomainEventMessage } from '../../../../core/application/ports/event-bus.port.js';
import { type SaleRepository } from '../../../sales/domain/repositories/sale.repository.js';
import { RegisterCashMovementUseCase } from '../../application/use-cases/register-cash-movement/register-cash-movement.use-case.js';
export declare class SaleCashHandler {
    private readonly registerCashMovement;
    private readonly sales;
    private readonly logger;
    constructor(registerCashMovement: RegisterCashMovementUseCase, sales: SaleRepository);
    onSaleRegistered(event: DomainEventMessage): Promise<void>;
    private describeSale;
}
