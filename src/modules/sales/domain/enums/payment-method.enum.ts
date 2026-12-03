/** Método de pagamento da venda. */
export enum PaymentMethod {
  CASH = 'CASH',
  MULTICAIXA = 'MULTICAIXA',
  BANK_TRANSFER = 'BANK_TRANSFER',
  CREDIT = 'CREDIT',
}

/** Estado da venda. */
export enum SaleStatus {
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}
