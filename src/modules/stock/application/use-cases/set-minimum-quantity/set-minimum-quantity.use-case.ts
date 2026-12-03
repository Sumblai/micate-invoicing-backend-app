import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import { ID_GENERATOR_PORT } from '../../../../../core/application/ports/id-generator.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import { FindProductByIdUseCase } from '../../../../catalog/application/use-cases/find-product-by-id/find-product-by-id.use-case.js';
import { StockItem } from '../../../domain/entities/stock-item.entity.js';
import {
  STOCK_ITEM_REPOSITORY,
  type StockItemRepository,
} from '../../../domain/repositories/stock-item.repository.js';
import { Quantity } from '../../../domain/value-objects/quantity.vo.js';
import type { SetMinimumQuantityInput } from './set-minimum-quantity.input.js';

/**
 * Use Case — definir stock mínimo (gera alerta LowStockDetected quando o
 * nível actual está abaixo do mínimo).
 */
@Injectable()
export class SetMinimumQuantityUseCase
  implements UseCase<SetMinimumQuantityInput, void>
{
  constructor(
    @Inject(STOCK_ITEM_REPOSITORY)
    private readonly stockItems: StockItemRepository,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
    @Inject(ID_GENERATOR_PORT) private readonly ids: IdGeneratorPort,
    private readonly findProductById: FindProductByIdUseCase,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: SetMinimumQuantityInput): Promise<void> {
    const companyId = this.context.requireUser().companyId;
    await this.findProductById.execute({ id: input.productId, companyId }); // lança PRODUCT_NOT_FOUND

    let item = await this.stockItems.findByProductId(input.productId, companyId);
    if (!item) {
      item = StockItem.create({
        id: this.ids.generate(),
        companyId,
        productId: input.productId,
      });
    }

    item.setMinQuantity(Quantity.of(input.minQuantity));

    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.stockItems.save(item, ctx);
      await this.outbox.record(item.pullDomainEvents(), ctx);
    });
  }
}
