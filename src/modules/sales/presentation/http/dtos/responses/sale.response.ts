/** Response — linha de venda. */
export interface SaleLineResponse {
  readonly productId: string;
  readonly productCode: string;
  readonly description: string;
  readonly quantity: number;
  readonly unitPrice: number;
  readonly discountPercentage: number;
  readonly lineTotal: number;
}

/** Response — venda do POS (inclui troco calculado). */
export interface SaleResponse {
  readonly id: string;
  readonly number: number;
  readonly operatorId: string;
  readonly customerId: string | null;
  readonly status: string;
  readonly lines: SaleLineResponse[];
  readonly subtotal: number;
  readonly discountTotal: number;
  readonly total: number;
  readonly paymentMethod: string;
  readonly amountPaid: number;
  readonly changeGiven: number;
  readonly createdAt: Date;
}
