/** Filtros de listagem de vendas. */
export interface SaleFilter {
  readonly operatorId?: string;
  readonly fromDate?: Date;
  readonly toDate?: Date;
}
