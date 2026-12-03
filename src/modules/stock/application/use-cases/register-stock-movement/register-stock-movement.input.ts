/** Input do use case RegisterStockMovement. */
export interface RegisterStockMovementInput {
  /** Empresa (tenant) — fornecido pelo handler; no request vem do utilizador. */
  readonly companyId?: string;
  readonly productId: string;
  readonly type: string;
  readonly quantity: number;
  readonly reason?: string;
  readonly userId?: string;
  /** Referência da origem (ex.: saleId) — rastreabilidade e idempotência. */
  readonly referenceId?: string;
}
