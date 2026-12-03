/** Tipo de movimentação financeira do caixa. */
export enum CashMovementKind {
  /** DESPESA — saída para despesas operacionais. */
  EXPENSE = 'EXPENSE',
  /** RECEITA — entrada não relacionada com vendas. */
  REVENUE = 'REVENUE',
  /** ENTRADA de numerário (fundo de troco). */
  CASH_IN = 'CASH_IN',
  /** SANGRIA — retirada de numerário. */
  CASH_OUT = 'CASH_OUT',
  /** VENDA — entrada automática por venda (evento SaleRegistered). */
  SALE_IN = 'SALE_IN',
}

/** Estado do caixa. */
export enum CashRegisterStatus {
  OPEN = 'OPEN',
  CLOSED = 'CLOSED',
}
