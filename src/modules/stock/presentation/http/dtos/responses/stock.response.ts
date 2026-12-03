/** Response — posição de stock de um produto. */
export interface StockItemResponse {
  readonly id: string;
  readonly productId: string;
  readonly productCode: string;
  readonly productName: string;
  readonly quantity: number;
  readonly minQuantity: number;
  readonly updatedAt: Date;
}

/** Response — movimentação de stock. */
export interface StockMovementResponse {
  readonly id: string;
  readonly productId: string;
  readonly productCode: string;
  readonly productName: string;
  readonly type: string;
  readonly quantity: number;
  readonly reason: string | null;
  readonly userId: string | null;
  readonly createdAt: Date;
}

/** Response — resultado de uma movimentação/ajuste. */
export interface StockMovementResultResponse {
  readonly movementId: string | null;
  readonly resultingQuantity: number;
}
