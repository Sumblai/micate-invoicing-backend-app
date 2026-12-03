/** Input do use case RegisterSale (finalização de venda no POS). */
export interface RegisterSaleInput {
  readonly operatorId: string;
  readonly customerId?: string;
  readonly lines: Array<{
    readonly productId: string;
    readonly quantity: number;
    readonly discountPercentage?: number;
    /** Preço unitário alternativo ao do catálogo (negociação no POS). */
    readonly unitPrice?: number;
  }>;
  readonly paymentMethod: string;
  readonly amountPaid: number;
}
