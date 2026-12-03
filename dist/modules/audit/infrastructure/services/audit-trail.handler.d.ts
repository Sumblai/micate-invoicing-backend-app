import type { DomainEventMessage } from '../../../../core/application/ports/event-bus.port.js';
import { RecordAuditUseCase } from '../../application/use-cases/record-audit/record-audit.use-case.js';
export declare class AuditTrailHandler {
    private readonly recordAudit;
    private readonly logger;
    constructor(recordAudit: RecordAuditUseCase);
    onUserCreated(event: DomainEventMessage): void;
    onUserUpdated(event: DomainEventMessage): void;
    onPasswordChanged(event: DomainEventMessage): void;
    onCompanyConfigured(event: DomainEventMessage): void;
    onProductCreated(event: DomainEventMessage): void;
    onProductUpdated(event: DomainEventMessage): void;
    onStockMovementRegistered(event: DomainEventMessage): void;
    onStockLevelChanged(event: DomainEventMessage): void;
    onLowStockDetected(event: DomainEventMessage): void;
    onSaleRegistered(event: DomainEventMessage): void;
    onSaleCancelled(event: DomainEventMessage): void;
    onEstablishmentCreated(event: DomainEventMessage): void;
    onEstablishmentUpdated(event: DomainEventMessage): void;
    private record;
}
