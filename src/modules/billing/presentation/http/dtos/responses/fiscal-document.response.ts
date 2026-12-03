/** Response — linha de documento fiscal. */
export interface FiscalLineResponse {
  readonly lineNumber: number;
  readonly productCode: string;
  readonly description: string;
  readonly quantity: number;
  readonly unitPrice: number;
  readonly taxType: string;
  readonly taxPercentage: number;
  readonly taxExemptionCode: string | null;
  readonly taxExemptionReason: string | null;
  readonly discountAmount: number;
  readonly netAmount: number;
  readonly taxAmount: number;
}

/** Response — documento fiscal electrónico (com hash e assinatura JWS). */
export interface FiscalDocumentResponse {
  readonly id: string;
  readonly seriesId: string;
  readonly documentType: string;
  readonly documentNo: string;
  readonly documentStatus: string;
  readonly rejectedDocumentNo: string | null;
  readonly saleId: string | null;
  readonly establishmentNumber: string;
  readonly customer: {
    readonly taxID: string;
    readonly country: string;
    readonly name: string;
  };
  readonly documentDate: Date;
  readonly lines: FiscalLineResponse[];
  readonly netTotal: number;
  readonly taxPayable: number;
  readonly grossTotal: number;
  readonly reason: string | null;
  readonly referenceDocumentNo: string | null;
  readonly hash: string;
  readonly previousHash: string | null;
  readonly jwsDocumentSignature: string;
  readonly issuanceMode: string;
  readonly agtStatus: string;
  readonly agtError: string | null;
  readonly requestId: string | null;
  readonly issuedAt: Date;
  readonly submittedAt: Date | null;
  readonly validatedAt: Date | null;
}

/** Response — série fiscal (atribuída pela AGT). */
export interface FiscalSeriesResponse {
  readonly id: string;
  readonly code: string;
  readonly documentType: string;
  readonly seriesYear: number;
  readonly establishmentNumber: string;
  readonly contingency: boolean;
  readonly status: string;
  readonly nextNumber: number;
  readonly createdAt: Date;
}
