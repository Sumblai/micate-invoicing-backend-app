import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import type { DomainEventMessage } from '../../../../core/application/ports/event-bus.port.js';
import { RegisterStockMovementUseCase } from '../../application/use-cases/register-stock-movement/register-stock-movement.use-case.js';
import { MovementType } from '../../domain/enums/movement-type.enum.js';

interface SaleLinePayload {
  productId: string;
  quantity: number;
}

interface SaleEventPayload {
  companyId: string;
  lines: SaleLinePayload[];
}

/**
 * Handler orientado a eventos — baixa e devolve stock consoante as vendas.
 *
 * - `SaleRegistered` → saída de stock (SALE_OUT) por linha da venda;
 * - `SaleCancelled`  → devolução de stock (RETURN_IN) por linha.
 *
 * Idempotência (garantia at-least-once do outbox): cada movimento é
 * gravado com `referenceId` (saleId ou saleId + ':cancel') e o repositório
 * ignora violações da restrição única — reentregas não duplicam stock.
 */
@Injectable()
export class SaleStockHandler {
  private readonly logger = new Logger(SaleStockHandler.name);

  constructor(
    private readonly registerStockMovement: RegisterStockMovementUseCase,
  ) {}

  @OnEvent('SaleRegistered')
  onSaleRegistered(event: DomainEventMessage): void {
    this.applyLines(event, MovementType.SALE_OUT, `Venda ${event.aggregateId}`);
  }

  @OnEvent('SaleCancelled')
  onSaleCancelled(event: DomainEventMessage): void {
    this.applyLines(
      event,
      MovementType.RETURN_IN,
      `Cancelamento da venda ${event.aggregateId}`,
      `${event.aggregateId}:cancel`,
    );
  }

  private applyLines(
    event: DomainEventMessage,
    type: MovementType,
    reason: string,
    referenceId?: string,
  ): void {
    const payload = event.payload as SaleEventPayload;
    for (const line of payload.lines ?? []) {
      void this.registerStockMovement
        .execute({
          companyId: payload.companyId,
          productId: line.productId,
          type,
          quantity: line.quantity,
          reason,
          referenceId: referenceId ?? event.aggregateId,
        })
        .catch((error: unknown) => {
          const message = error instanceof Error ? error.message : String(error);
          this.logger.error(
            `Falha ao actualizar stock da venda ${event.aggregateId}: ${message}`,
          );
        });
    }
  }
}
