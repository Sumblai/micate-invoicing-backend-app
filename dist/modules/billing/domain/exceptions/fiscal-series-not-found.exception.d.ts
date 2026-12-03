import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class FiscalSeriesNotFoundException extends DomainException {
    readonly code = "FISCAL_SERIES_NOT_FOUND";
    constructor(documentType?: string);
}
