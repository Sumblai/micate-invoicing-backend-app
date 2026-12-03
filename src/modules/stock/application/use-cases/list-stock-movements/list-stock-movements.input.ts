/** Input do use case ListStockMovements (filtros opcionais). */
export interface ListStockMovementsInput {
  readonly productId?: string;
  readonly type?: string;
  readonly fromDate?: Date;
  readonly toDate?: Date;
}
