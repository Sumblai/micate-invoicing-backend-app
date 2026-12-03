import type { TransactionContext } from '../../../../core/application/ports/transaction-context.js';
import type { StockItem } from '../entities/stock-item.entity.js';

export const STOCK_ITEM_REPOSITORY = 'STOCK_ITEM_REPOSITORY';

/** Porta do repositório de posições de stock. */
export interface StockItemRepository {
  findById(id: string, companyId: string): Promise<StockItem | null>;
  findByProductId(productId: string, companyId: string): Promise<StockItem | null>;
  findAll(companyId: string): Promise<StockItem[]>;
  save(item: StockItem, ctx: TransactionContext): Promise<void>;
}
