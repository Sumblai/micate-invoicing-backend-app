/** Tipos de movimentação de stock. */
export enum MovementType {
  /** Entrada por compra a fornecedor. */
  PURCHASE_IN = 'PURCHASE_IN',
  /** Saída por venda (POS). */
  SALE_OUT = 'SALE_OUT',
  /** Ajuste positivo (inventário, correcção). */
  ADJUSTMENT_IN = 'ADJUSTMENT_IN',
  /** Ajuste negativo (inventário, perdas, correcção). */
  ADJUSTMENT_OUT = 'ADJUSTMENT_OUT',
  /** Entrada por devolução de cliente. */
  RETURN_IN = 'RETURN_IN',
  /** Saída por devolução a fornecedor. */
  RETURN_OUT = 'RETURN_OUT',
}

/** Tipos que aumentam o stock. */
export const INBOUND_TYPES: ReadonlySet<MovementType> = new Set([
  MovementType.PURCHASE_IN,
  MovementType.ADJUSTMENT_IN,
  MovementType.RETURN_IN,
]);

/** Tipos que diminuem o stock. */
export const OUTBOUND_TYPES: ReadonlySet<MovementType> = new Set([
  MovementType.SALE_OUT,
  MovementType.ADJUSTMENT_OUT,
  MovementType.RETURN_OUT,
]);
