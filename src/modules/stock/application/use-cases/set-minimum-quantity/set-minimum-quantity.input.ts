/** Input do use case SetMinimumQuantity (alertas de stock mínimo). */
export interface SetMinimumQuantityInput {
  readonly productId: string;
  readonly minQuantity: number;
}
