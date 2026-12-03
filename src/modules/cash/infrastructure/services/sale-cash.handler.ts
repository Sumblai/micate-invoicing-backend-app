import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import type { DomainEventMessage } from '../../../../core/application/ports/event-bus.port.js';
import { CashMovementKind } from '../../domain/enums/cash-movement-kind.enum.js';
import { RegisterCashMovementUseCase } from '../../application/use-cases/register-cash-movement/register-cash-movement.use-case.js';

/**
 * Handler orientado a eventos — regista a entrada de caixa de cada venda.
 *
 * `SaleRegistered` → movimento SALE_IN (idempotência por referenceId=saleId).
 */
@Injectable()
export class SaleCashHandler {
  private readonly logger = new Logger(SaleCashHandler.name);

  constructor(
    private readonly registerCashMovement: RegisterCashMovementUseCase,
  ) {}

  @OnEvent('SaleRegistered')
  onSaleRegistered(event: DomainEventMessage): void {
    const payload = event.payload as {
      companyId: string;
      total: number;
      operatorId: string;
    };
    void this.registerCashMovement
      .execute({
        companyId: payload.companyId,
        kind: CashMovementKind.SALE_IN,
        amount: payload.total,
        description: `Venda ${event.aggregateId}`,
        userId: payload.operatorId,
        referenceId: event.aggregateId,
      })
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : String(error);
        this.logger.error(
          `Falha ao registar entrada de caixa da venda ${event.aggregateId}: ${message}`,
        );
      });
  }
}
