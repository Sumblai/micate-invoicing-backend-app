import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import { ID_GENERATOR_PORT } from '../../../../../core/application/ports/id-generator.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import {
  PRODUCT_REPOSITORY,
  ProductNotFoundException,
  type ProductRepository,
} from '../../../../catalog/index.js';
import {
  STOCK_ITEM_REPOSITORY,
  InsufficientStockException,
  type StockItemRepository,
} from '../../../../stock/index.js';
// Imports directos dos ficheiros-fonte (evitar o barril cash/index, que cria
// um ciclo de módulos ao importar o sales).
import { CashRegisterNotOpenException } from '../../../../cash/domain/exceptions/cash.exceptions.js';
import {
  CASH_REGISTER_REPOSITORY,
  type CashRegisterRepository,
} from '../../../../cash/domain/repositories/cash.repository.js';
import { Sale } from '../../../domain/entities/sale.entity.js';
import { SaleNotFoundException } from '../../../domain/exceptions/sale-not-found.exception.js';
import {
  SALE_REPOSITORY,
  type SaleRepository,
} from '../../../domain/repositories/sale.repository.js';
import type { RegisterSaleInput } from './register-sale.input.js';

/**
 * Use Case — finalização de venda no POS.
 *
 * Valida produtos (catálogo) e disponibilidade (stock), calcula totais e
 * troco, e persiste a venda + evento SaleRegistered na MESMA transacção
 * (Transactional Outbox):
 * - o stock é baixado de forma assíncrona pelo SaleStockHandler (módulo
 *   stock), consumindo o evento com idempotência por referenceId;
 * - a facturação (Fase 6) consumirá o mesmo evento.
 */
@Injectable()
export class RegisterSaleUseCase implements UseCase<RegisterSaleInput, Sale> {
  constructor(
    @Inject(SALE_REPOSITORY) private readonly sales: SaleRepository,
    @Inject(PRODUCT_REPOSITORY) private readonly products: ProductRepository,
    @Inject(STOCK_ITEM_REPOSITORY)
    private readonly stockItems: StockItemRepository,
    @Inject(CASH_REGISTER_REPOSITORY)
    private readonly cashRegisters: CashRegisterRepository,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
    @Inject(ID_GENERATOR_PORT) private readonly ids: IdGeneratorPort,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: RegisterSaleInput): Promise<Sale> {
    const companyId = this.context.requireUser().companyId;

    // Regra de negócio: vendas exigem caixa aberto. O turno (caixa) garante a
    // reconciliação do numerário no fecho — sem caixa, o movimento SALE_IN
    // ficaria fora de qualquer turno e o fecho não bateria certo.
    const openRegister = await this.cashRegisters.findOpen(companyId);
    if (!openRegister) {
      throw new CashRegisterNotOpenException(
        'Não é possível registar vendas com o caixa fechado — abra o caixa primeiro',
      );
    }

    const lines: Array<{
      productId: string;
      productCode: string;
      description: string;
      quantity: number;
      unitPrice: number;
      discountPercentage?: number;
    }> = [];

    for (const line of input.lines) {
      const product = await this.products.findById(line.productId, companyId);
      if (!product) throw new ProductNotFoundException(line.productId);

      const item = await this.stockItems.findByProductId(line.productId, companyId);
      const available = item?.state.quantity.value ?? 0;
      if (available < line.quantity) {
        throw new InsufficientStockException(
          line.productId,
          available,
          line.quantity,
        );
      }

      lines.push({
        productId: line.productId,
        productCode: product.state.code.value,
        description: product.state.name,
        quantity: line.quantity,
        unitPrice: line.unitPrice ?? product.state.salePrice.value,
        discountPercentage: line.discountPercentage,
      });
    }

    const sale = Sale.register({
      id: this.ids.generate(),
      companyId,
      operatorId: input.operatorId,
      customerId: input.customerId ?? null,
      lines,
      paymentMethod: input.paymentMethod,
      amountPaid: input.amountPaid,
    });

    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.sales.save(sale, ctx);
      await this.outbox.record(sale.pullDomainEvents(), ctx);
    });

    // O número sequencial é atribuído pela BD no INSERT — reler o agregado.
    const saved = await this.sales.findById(sale.id, companyId);
    if (!saved) throw new SaleNotFoundException(sale.id);
    return saved;
  }
}
