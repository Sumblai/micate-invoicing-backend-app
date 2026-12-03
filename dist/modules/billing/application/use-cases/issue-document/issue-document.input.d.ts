import type { DocumentCustomerInput, DocumentLineInput } from '../../interfaces/document-filter.interface.js';
export interface IssueDocumentInput {
    readonly companyId?: string;
    readonly documentType: string;
    readonly saleId?: string;
    readonly establishmentNumber?: string;
    readonly customer?: DocumentCustomerInput;
    readonly lines?: DocumentLineInput[];
    readonly reason?: string;
    readonly referenceDocumentNo?: string;
}
