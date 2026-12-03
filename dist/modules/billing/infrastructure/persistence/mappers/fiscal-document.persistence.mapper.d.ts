import { FiscalDocument } from '../../../domain/entities/fiscal-document.entity.js';
export interface FiscalDocumentLineRow {
    lineNumber: number;
    productCode: string;
    description: string;
    quantity: unknown;
    unitPrice: unknown;
    taxType: string;
    taxPercentage: unknown;
    taxExemptionCode: string | null;
    taxExemptionReason: string | null;
    discountAmount: unknown;
    netAmount: unknown;
    taxAmount: unknown;
}
export interface FiscalDocumentRow {
    id: string;
    seriesId: string;
    documentType: string;
    documentNo: string;
    documentStatus: string;
    rejectedDocumentNo: string | null;
    saleId: string | null;
    companyId: string;
    establishmentNumber: string;
    customerTaxID: string;
    customerCountry: string;
    customerName: string;
    documentDate: Date;
    netTotal: unknown;
    taxPayable: unknown;
    grossTotal: unknown;
    reason: string | null;
    referenceDocumentNo: string | null;
    previousHash: string | null;
    hash: string;
    jwsDocumentSignature: string;
    issuanceMode: string;
    submissionUuid: string | null;
    requestId: string | null;
    agtStatus: string;
    agtError: string | null;
    issuedAt: Date;
    submittedAt: Date | null;
    validatedAt: Date | null;
    lines?: FiscalDocumentLineRow[];
}
export declare class FiscalDocumentPersistenceMapper {
    static toDomain(row: FiscalDocumentRow): FiscalDocument;
    private static lineToDomain;
}
