import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import {
  PRODUCT_REPOSITORY,
  type ProductRepository,
} from '../../../../catalog/index.js';
import type { StockItemView } from '../../interfaces/stock-view.interface.js';
import {
  STOCK_ITEM_REPOSITORY,
  type StockItemRepository,
} from '../../../domain/repositories/stock-item.repository.js';

/**
 * Use Case — listar posições de stock (com código e nome do produto).
 */
@Injectable()
export class ListStockItemsUseCase implements UseCase<void, StockItemView[]> {
  constructor(
    @Inject(STOCK_ITEM_REPOSITORY)
    private readonly stockItems: StockItemRepository,
    @Inject(PRODUCT_REPOSITORY) private readonly products: ProductRepository,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(): Promise<StockItemView[]> {
    const companyId = this.context.requireUser().companyId;
    const [items, products] = await Promise.all([
      this.stockItems.findAll(companyId),
      this.products.findAll(companyId),
    ]);
    const productsById = new Map(products.map((p) => [p.id, p]));

    return items.map((item) => {
      const state = item.state;
      const product = productsById.get(state.productId);
      return {
        id: item.id,
        productId: state.productId,
        productCode: product?.state.code.value ?? '',
        productName: product?.state.name ?? '',
        quantity: state.quantity.value,
        minQuantity: state.minQuantity.value,
        updatedAt: state.updatedAt,
      };
    });
  }
}
