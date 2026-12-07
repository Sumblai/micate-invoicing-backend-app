import { Inject, Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import type { DomainEventMessage } from '../../../../core/application/ports/event-bus.port.js';
import {
  SALE_REPOSITORY,
  type SaleRepository,
} from '../../../sales/domain/repositories/sale.repository.js';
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
    @Inject(SALE_REPOSITORY) private readonly sales: SaleRepository,
  ) {}

  @OnEvent('SaleRegistered')
  async onSaleRegistered(event: DomainEventMessage): Promise<void> {
    const payload = event.payload as {
      companyId: string;
      total: number;
      operatorId: string;
    };
    // Descrição legível ("Venda #12"); o referenceId mantém o saleId como
    // chave de idempotência — protegido contra reentregas do outbox.
    const description = await this.describeSale(
      event.aggregateId,
      payload.companyId,
    );
    void this.registerCashMovement
      .execute({
        companyId: payload.companyId,
        kind: CashMovementKind.SALE_IN,
        amount: payload.total,
        description,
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

  /** "Venda #N" (número sequencial) — fallback para o id se a venda não existir. */
  private async describeSale(
    saleId: string,
    companyId: string,
  ): Promise<string> {
    try {
      const sale = await this.sales.findById(saleId, companyId);
      if (sale) return `Venda #${sale.state.number}`;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.warn(
        `Não foi possível resolver o número da venda ${saleId}: ${message}`,
      );
    }
    return `Venda ${saleId}`;
  }
}
