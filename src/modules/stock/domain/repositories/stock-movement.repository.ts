import type { TransactionContext } from '../../../../core/application/ports/transaction-context.js';
import type { MovementFilter } from '../../application/interfaces/movement-filter.interface.js';
import type { StockMovement } from '../entities/stock-movement.entity.js';

export const STOCK_MOVEMENT_REPOSITORY = 'STOCK_MOVEMENT_REPOSITORY';

/** Porta do repositório de movimentações de stock. */
export interface StockMovementRepository {
  save(movement: StockMovement, ctx: TransactionContext): Promise<void>;
  findAll(companyId: string, filter?: MovementFilter): Promise<StockMovement[]>;
}
