import type { DomainEventMessage } from '../../../../core/application/ports/event-bus.port.js';
import { RegisterCashMovementUseCase } from '../../application/use-cases/register-cash-movement/register-cash-movement.use-case.js';
export declare class SaleCashHandler {
    private readonly registerCashMovement;
    private readonly logger;
    constructor(registerCashMovement: RegisterCashMovementUseCase);
    onSaleRegistered(event: DomainEventMessage): void;
}
