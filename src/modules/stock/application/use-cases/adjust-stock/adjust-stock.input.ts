/** Input do use case AdjustStock (contagem física de inventário). */
export interface AdjustStockInput {
  readonly productId: string;
  readonly countedQuantity: number;
  readonly reason?: string;
  readonly userId?: string;
}
