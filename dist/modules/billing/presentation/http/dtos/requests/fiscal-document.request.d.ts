import { DocumentType } from '../../../../domain/enums/document-type.enum.js';
export declare class DocumentLineDto {
    productCode: string;
    description: string;
    quantity: number;
    unitPrice: number;
    discountAmount?: number;
    taxPercentage?: number;
    taxExemptionCode?: string;
    taxExemptionReason?: string;
}
export declare class DocumentCustomerDto {
    taxID?: string;
    country?: string;
    name?: string;
}
export declare class IssueDocumentDto {
    documentType: DocumentType;
    saleId?: string;
    establishmentNumber?: string;
    customer?: DocumentCustomerDto;
    lines?: DocumentLineDto[];
    reason?: string;
    referenceDocumentNo?: string;
}
export declare class IssueCreditNoteDto {
    baseDocumentNo: string;
    reason: string;
}
export declare class RequestFiscalSeriesDto {
    documentType: DocumentType;
    establishmentNumber?: string;
    contingency?: boolean;
}
