import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class FiscalDocumentNotFoundException extends DomainException {
    readonly code = "FISCAL_DOCUMENT_NOT_FOUND";
    constructor(identifier?: string);
}
