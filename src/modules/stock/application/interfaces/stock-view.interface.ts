import type { MovementType } from '../../domain/enums/movement-type.enum.js';

/** Vista de posição de stock (para respostas da API). */
export interface StockItemView {
  readonly id: string;
  readonly productId: string;
  readonly productCode: string;
  readonly productName: string;
  readonly quantity: number;
  readonly minQuantity: number;
  readonly updatedAt: Date;
}

/** Vista de movimentação de stock (para respostas da API). */
export interface StockMovementView {
  readonly id: string;
  readonly productId: string;
  readonly productCode: string;
  readonly productName: string;
  readonly type: MovementType;
  readonly quantity: number;
  readonly reason: string | null;
  readonly userId: string | null;
  readonly createdAt: Date;
}
