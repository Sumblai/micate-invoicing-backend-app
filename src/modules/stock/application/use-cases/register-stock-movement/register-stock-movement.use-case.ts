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
import { StockMovement } from '../../../domain/entities/stock-movement.entity.js';
import { MovementType } from '../../../domain/enums/movement-type.enum.js';
import {
  STOCK_ITEM_REPOSITORY,
  type StockItemRepository,
} from '../../../domain/repositories/stock-item.repository.js';
import {
  STOCK_MOVEMENT_REPOSITORY,
  type StockMovementRepository,
} from '../../../domain/repositories/stock-movement.repository.js';
import { Quantity } from '../../../domain/value-objects/quantity.vo.js';
import type { RegisterStockMovementInput } from './register-stock-movement.input.js';

export interface RegisterStockMovementResult {
  readonly movementId: string;
  readonly resultingQuantity: number;
}

/**
 * Use Case — registar movimentação de stock (entrada ou saída).
 *
 * Cria a posição de stock no primeiro movimento, valida disponibilidade
 * para saídas e persiste movimento + posição + eventos na MESMA
 * transacção (Transactional Outbox).
 */
@Injectable()
export class RegisterStockMovementUseCase
  implements UseCase<RegisterStockMovementInput, RegisterStockMovementResult>
{
  constructor(
    @Inject(STOCK_ITEM_REPOSITORY)
    private readonly stockItems: StockItemRepository,
    @Inject(STOCK_MOVEMENT_REPOSITORY)
    private readonly stockMovements: StockMovementRepository,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
    @Inject(ID_GENERATOR_PORT) private readonly ids: IdGeneratorPort,
    private readonly findProductById: FindProductByIdUseCase,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(
    input: RegisterStockMovementInput,
  ): Promise<RegisterStockMovementResult> {
    const companyId = input.companyId ?? this.context.requireUser().companyId;
    await this.findProductById.execute({ id: input.productId, companyId }); // lança PRODUCT_NOT_FOUND

    const type = input.type as MovementType;
    const quantity = Quantity.positive(input.quantity);

    let item = await this.stockItems.findByProductId(input.productId, companyId);
    if (!item) {
      item = StockItem.create({
        id: this.ids.generate(),
        companyId,
        productId: input.productId,
      });
    }

    const resultingQuantity = item.applyMovement(type, quantity);

    const movement = StockMovement.create({
      id: this.ids.generate(),
      companyId,
      productId: input.productId,
      type,
      quantity: quantity.value,
      reason: input.reason ?? null,
      referenceId: input.referenceId ?? null,
      userId: input.userId ?? null,
    });

    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.stockItems.save(item, ctx);
      await this.stockMovements.save(movement, ctx);
      await this.outbox.record(
        [...item.pullDomainEvents()],
        ctx,
      );
    });

    return { movementId: movement.id, resultingQuantity };
  }
}
