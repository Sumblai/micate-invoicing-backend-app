import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import {
  PRODUCT_REPOSITORY,
  type ProductRepository,
} from '../../../../catalog/index.js';
import type { StockMovementView } from '../../interfaces/stock-view.interface.js';
import type { MovementType } from '../../../domain/enums/movement-type.enum.js';
import {
  STOCK_MOVEMENT_REPOSITORY,
  type StockMovementRepository,
} from '../../../domain/repositories/stock-movement.repository.js';
import type { ListStockMovementsInput } from './list-stock-movements.input.js';

/**
 * Use Case — histórico de movimentações de stock (com dados do produto).
 */
@Injectable()
export class ListStockMovementsUseCase
  implements UseCase<ListStockMovementsInput, StockMovementView[]>
{
  constructor(
    @Inject(STOCK_MOVEMENT_REPOSITORY)
    private readonly stockMovements: StockMovementRepository,
    @Inject(PRODUCT_REPOSITORY) private readonly products: ProductRepository,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(
    input: ListStockMovementsInput,
  ): Promise<StockMovementView[]> {
    const companyId = this.context.requireUser().companyId;
    const [movements, products] = await Promise.all([
      this.stockMovements.findAll(companyId, {
        productId: input.productId,
        type: input.type as MovementType | undefined,
        fromDate: input.fromDate,
        toDate: input.toDate,
      }),
      this.products.findAll(companyId),
    ]);
    const productsById = new Map(products.map((p) => [p.id, p]));

    return movements.map((movement) => {
      const state = movement.state;
      const product = productsById.get(state.productId);
      return {
        id: movement.id,
        productId: state.productId,
        productCode: product?.state.code.value ?? '',
        productName: product?.state.name ?? '',
        type: state.type,
        quantity: state.quantity.value,
        reason: state.reason,
        userId: state.userId,
        createdAt: state.createdAt,
      };
    });
  }
}
