import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import type { DomainEventMessage } from '../../../../core/application/ports/event-bus.port.js';
import { RecordAuditUseCase } from '../../application/use-cases/record-audit/record-audit.use-case.js';

/**
 * Handler de auditoria orientado a eventos.
 *
 * Consome os eventos de domínio publicados pelo OutboxProcessor no event
 * bus e escreve-os no trilho de auditoria (histórico de actividades).
 * Os handlers devem ser idempotentes (garantia at-least-once do outbox).
 */
@Injectable()
export class AuditTrailHandler {
  private readonly logger = new Logger(AuditTrailHandler.name);

  constructor(private readonly recordAudit: RecordAuditUseCase) {}

  @OnEvent('UserCreated')
  onUserCreated(event: DomainEventMessage): void {
    this.record(event);
  }

  @OnEvent('UserUpdated')
  onUserUpdated(event: DomainEventMessage): void {
    this.record(event);
  }

  @OnEvent('PasswordChanged')
  onPasswordChanged(event: DomainEventMessage): void {
    this.record(event);
  }

  @OnEvent('CompanyConfigured')
  onCompanyConfigured(event: DomainEventMessage): void {
    this.record(event);
  }

  @OnEvent('ProductCreated')
  onProductCreated(event: DomainEventMessage): void {
    this.record(event);
  }

  @OnEvent('ProductUpdated')
  onProductUpdated(event: DomainEventMessage): void {
    this.record(event);
  }

  @OnEvent('StockMovementRegistered')
  onStockMovementRegistered(event: DomainEventMessage): void {
    this.record(event);
  }

  @OnEvent('StockLevelChanged')
  onStockLevelChanged(event: DomainEventMessage): void {
    this.record(event);
  }

  @OnEvent('LowStockDetected')
  onLowStockDetected(event: DomainEventMessage): void {
    this.record(event);
  }

  @OnEvent('SaleRegistered')
  onSaleRegistered(event: DomainEventMessage): void {
    this.record(event);
  }

  @OnEvent('SaleCancelled')
  onSaleCancelled(event: DomainEventMessage): void {
    this.record(event);
  }

  @OnEvent('EstablishmentCreated')
  onEstablishmentCreated(event: DomainEventMessage): void {
    this.record(event);
  }

  @OnEvent('EstablishmentUpdated')
  onEstablishmentUpdated(event: DomainEventMessage): void {
    this.record(event);
  }

  private record(event: DomainEventMessage): void {
    void this.recordAudit
      .execute({
        companyId: (event.payload as { companyId?: string })?.companyId ?? null,
        userId: event.aggregateType === 'User' ? event.aggregateId : null,
        action: event.eventName,
        resource: event.aggregateType,
        details: {
          eventId: event.eventId,
          aggregateId: event.aggregateId,
          payload: event.payload,
        },
      })
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : String(error);
        this.logger.error(`Falha ao registar auditoria: ${message}`);
      });
  }
}
