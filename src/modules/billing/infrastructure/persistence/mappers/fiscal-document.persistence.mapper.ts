import {
  FiscalDocument,
  type FiscalDocumentLineProps,
  type FiscalDocumentProps,
} from '../../../domain/entities/fiscal-document.entity.js';
import {
  AgtDocumentStatus,
  DocumentStatus,
  IssuanceMode,
} from '../../../domain/enums/document-type.enum.js';
import { DocumentNo } from '../../../domain/value-objects/document-no.vo.js';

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

/** Mapper — linha(s) da BD ↔ entidade de domínio. */
export class FiscalDocumentPersistenceMapper {
  static toDomain(row: FiscalDocumentRow): FiscalDocument {
    const props: FiscalDocumentProps = {
      seriesId: row.seriesId,
      documentType: row.documentType,
      documentNo: DocumentNo.fromString(row.documentNo),
      documentStatus: row.documentStatus as DocumentStatus,
      rejectedDocumentNo: row.rejectedDocumentNo,
      saleId: row.saleId,
      companyId: row.companyId,
      establishmentNumber: row.establishmentNumber,
      customerTaxID: row.customerTaxID,
      customerCountry: row.customerCountry,
      customerName: row.customerName,
      documentDate: row.documentDate,
      lines: (row.lines ?? []).map((line) => this.lineToDomain(line)),
      netTotal: Number(row.netTotal),
      taxPayable: Number(row.taxPayable),
      grossTotal: Number(row.grossTotal),
      reason: row.reason,
      referenceDocumentNo: row.referenceDocumentNo,
      previousHash: row.previousHash,
      hash: row.hash,
      jwsDocumentSignature: row.jwsDocumentSignature,
      issuanceMode: row.issuanceMode as IssuanceMode,
      submissionUuid: row.submissionUuid,
      requestId: row.requestId,
      agtStatus: row.agtStatus as AgtDocumentStatus,
      agtError: row.agtError,
      issuedAt: row.issuedAt,
      submittedAt: row.submittedAt,
      validatedAt: row.validatedAt,
    };
    return FiscalDocument.rehydrate(props, row.id);
  }

  private static lineToDomain(row: FiscalDocumentLineRow): FiscalDocumentLineProps {
    return {
      lineNumber: row.lineNumber,
      productCode: row.productCode,
      description: row.description,
      quantity: Number(row.quantity),
      unitPrice: Number(row.unitPrice),
      taxType: row.taxType,
      taxPercentage: Number(row.taxPercentage),
      taxExemptionCode: row.taxExemptionCode,
      taxExemptionReason: row.taxExemptionReason,
      discountAmount: Number(row.discountAmount),
      netAmount: Number(row.netAmount),
      taxAmount: Number(row.taxAmount),
    };
  }
}
