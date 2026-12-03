/** Response — caixa. */
export interface CashRegisterResponse {
  readonly id: string;
  readonly status: string;
  readonly openedBy: string;
  readonly openedAt: Date;
  readonly openingAmount: number;
  readonly closingAmount: number | null;
  readonly closedAt: Date | null;
  readonly closedBy: string | null;
}

/** Response — movimentação financeira. */
export interface CashMovementResponse {
  readonly id: string;
  readonly registerId: string | null;
  readonly kind: string;
  readonly amount: number;
  readonly description: string;
  readonly referenceId: string | null;
  readonly userId: string | null;
  readonly createdAt: Date;
}
