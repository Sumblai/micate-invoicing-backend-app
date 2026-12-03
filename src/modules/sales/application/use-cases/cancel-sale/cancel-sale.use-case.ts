import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import type { Sale } from '../../../domain/entities/sale.entity.js';
import { SaleNotFoundException } from '../../../domain/exceptions/sale-not-found.exception.js';
import {
  SALE_REPOSITORY,
  type SaleRepository,
} from '../../../domain/repositories/sale.repository.js';
import type { CancelSaleInput } from './cancel-sale.input.js';

/**
 * Use Case — cancelar venda.
 *
 * O evento SaleCancelled devolve o stock (SaleStockHandler, módulo stock).
 * Nota fiscal: a anulação de factura é tratada na Fase 6 (nota de crédito).
 */
@Injectable()
export class CancelSaleUseCase implements UseCase<CancelSaleInput, Sale> {
  constructor(
    @Inject(SALE_REPOSITORY) private readonly sales: SaleRepository,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: CancelSaleInput): Promise<Sale> {
    const companyId = this.context.requireUser().companyId;
    const sale = await this.sales.findById(input.id, companyId);
    if (!sale) throw new SaleNotFoundException(input.id);

    sale.cancel(input.reason ?? null);

    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.sales.save(sale, ctx);
      await this.outbox.record(sale.pullDomainEvents(), ctx);
    });

    return sale;
  }
}
