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
import type { AdjustStockInput } from './adjust-stock.input.js';

export interface AdjustStockResult {
  readonly movementId: string | null;
  readonly resultingQuantity: number;
  readonly difference: number;
}

/**
 * Use Case — ajuste de stock por contagem física (inventário).
 *
 * Compara a contagem com o nível actual e regista uma movimentação de
 * ajuste (ADJUSTMENT_IN ou ADJUSTMENT_OUT) — histórico completo para o
 * SAF-T de inventário (art. 24.º d) do DP 71/25).
 */
@Injectable()
export class AdjustStockUseCase
  implements UseCase<AdjustStockInput, AdjustStockResult>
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

  async execute(input: AdjustStockInput): Promise<AdjustStockResult> {
    const companyId = this.context.requireUser().companyId;
    await this.findProductById.execute({ id: input.productId, companyId }); // lança PRODUCT_NOT_FOUND

    const counted = Quantity.of(input.countedQuantity);

    let item = await this.stockItems.findByProductId(input.productId, companyId);
    if (!item) {
      item = StockItem.create({
        id: this.ids.generate(),
        companyId,
        productId: input.productId,
      });
    }

    const before = item.state.quantity.value;
    const difference = counted.value - before;

    let movement: StockMovement | null = null;
    if (difference !== 0) {
      movement = StockMovement.create({
        id: this.ids.generate(),
        companyId,
        productId: input.productId,
        type:
          difference > 0
            ? MovementType.ADJUSTMENT_IN
            : MovementType.ADJUSTMENT_OUT,
        quantity: Math.abs(difference),
        reason: input.reason ?? 'Ajuste de inventário',
        userId: input.userId ?? null,
      });
      item.adjustTo(counted);
    }

    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.stockItems.save(item, ctx);
      if (movement) {
        await this.stockMovements.save(movement, ctx);
      }
      await this.outbox.record(item.pullDomainEvents(), ctx);
    });

    return {
      movementId: movement?.id ?? null,
      resultingQuantity: counted.value,
      difference,
    };
  }
}
