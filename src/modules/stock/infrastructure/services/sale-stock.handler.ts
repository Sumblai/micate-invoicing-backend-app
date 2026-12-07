import { Inject, Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import type { DomainEventMessage } from '../../../../core/application/ports/event-bus.port.js';
import {
  SALE_REPOSITORY,
  type SaleRepository,
} from '../../../sales/domain/repositories/sale.repository.js';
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
    @Inject(SALE_REPOSITORY) private readonly sales: SaleRepository,
  ) {}

  @OnEvent('SaleRegistered')
  async onSaleRegistered(event: DomainEventMessage): Promise<void> {
    const label = await this.saleLabel(event);
    this.applyLines(event, MovementType.SALE_OUT, `Venda ${label}`);
  }

  @OnEvent('SaleCancelled')
  async onSaleCancelled(event: DomainEventMessage): Promise<void> {
    const label = await this.saleLabel(event);
    this.applyLines(
      event,
      MovementType.RETURN_IN,
      `Cancelamento da venda ${label}`,
      `${event.aggregateId}:cancel`,
    );
  }

  /** Rótulo legível da venda: "#12" (número) ou o id, se não for possível resolver. */
  private async saleLabel(event: DomainEventMessage): Promise<string> {
    const payload = event.payload as SaleEventPayload;
    try {
      const sale = await this.sales.findById(
        event.aggregateId,
        payload.companyId,
      );
      if (sale) return `#${sale.state.number}`;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.warn(
        `Não foi possível resolver o número da venda ${event.aggregateId}: ${message}`,
      );
    }
    return event.aggregateId;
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
