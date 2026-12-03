import { StockItem } from '../../../domain/entities/stock-item.entity.js';
import { Quantity } from '../../../domain/value-objects/quantity.vo.js';

export interface StockItemRow {
  id: string;
  companyId: string;
  productId: string;
  quantity: unknown;
  minQuantity: unknown;
  updatedAt: Date;
}

/** Mapper — linha da BD ↔ entidade de domínio. */
export class StockItemPersistenceMapper {
  static toDomain(row: StockItemRow): StockItem {
    return StockItem.rehydrate(
      {
        companyId: row.companyId,
        productId: row.productId,
        quantity: Quantity.of(Number(row.quantity)),
        minQuantity: Quantity.of(Number(row.minQuantity)),
        updatedAt: row.updatedAt,
      },
      row.id,
    );
  }

  static toPersistence(item: StockItem): {
    companyId: string;
    productId: string;
    quantity: number;
    minQuantity: number;
    updatedAt: Date;
  } {
    const state = item.state;
    return {
      companyId: state.companyId,
      productId: state.productId,
      quantity: state.quantity.value,
      minQuantity: state.minQuantity.value,
      updatedAt: state.updatedAt,
    };
  }
}
