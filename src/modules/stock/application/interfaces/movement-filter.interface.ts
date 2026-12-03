import type { MovementType } from '../../domain/enums/movement-type.enum.js';

/** Filtros de listagem de movimentações de stock. */
export interface MovementFilter {
  readonly productId?: string;
  readonly type?: MovementType;
  readonly fromDate?: Date;
  readonly toDate?: Date;
}
