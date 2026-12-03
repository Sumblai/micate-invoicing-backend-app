/** Input do use case RegisterCashMovement. */
export interface RegisterCashMovementInput {
  /** Empresa (tenant) — fornecido pelo handler; no request vem do utilizador. */
  readonly companyId?: string;
  readonly kind: string;
  readonly amount: number;
  readonly description: string;
  readonly userId?: string;
  readonly referenceId?: string;
}
