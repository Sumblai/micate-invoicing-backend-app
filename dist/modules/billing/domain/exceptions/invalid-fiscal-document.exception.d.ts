import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class InvalidFiscalDocumentException extends DomainException {
    readonly code = "INVALID_FISCAL_DOCUMENT";
    constructor(message: string);
}
