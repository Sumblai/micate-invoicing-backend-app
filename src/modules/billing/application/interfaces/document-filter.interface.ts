/** Filtros de listagem de documentos fiscais. */
export interface DocumentFilter {
  readonly documentType?: string;
  readonly agtStatus?: string;
  readonly saleId?: string;
  readonly fromDate?: Date;
  readonly toDate?: Date;
}

/** Linha de entrada para emissão de documento. */
export interface DocumentLineInput {
  readonly productCode: string;
  readonly description: string;
  readonly quantity: number;
  readonly unitPrice: number;
  readonly discountAmount?: number;
  readonly taxPercentage?: number;
  readonly taxExemptionCode?: string;
  readonly taxExemptionReason?: string;
}

/** Dados do adquirente (B2C usa NIF genérico 999999999 — Anexo I). */
export interface DocumentCustomerInput {
  readonly taxID?: string;
  readonly country?: string;
  readonly name?: string;
}
