import { StockMovement } from '../../../domain/entities/stock-movement.entity.js';
import type { MovementType } from '../../../domain/enums/movement-type.enum.js';
import { Quantity } from '../../../domain/value-objects/quantity.vo.js';

export interface StockMovementRow {
  id: string;
  companyId: string;
  productId: string;
  type: string;
  quantity: unknown;
  reason: string | null;
  referenceId: string | null;
  userId: string | null;
  createdAt: Date;
}

/** Mapper — linha da BD ↔ entidade de domínio. */
export class StockMovementPersistenceMapper {
  static toDomain(row: StockMovementRow): StockMovement {
    return StockMovement.rehydrate(
      {
        companyId: row.companyId,
        productId: row.productId,
        type: row.type as MovementType,
        quantity: Quantity.of(Number(row.quantity)),
        reason: row.reason,
        referenceId: row.referenceId,
        userId: row.userId,
        createdAt: row.createdAt,
      },
      row.id,
    );
  }
}
