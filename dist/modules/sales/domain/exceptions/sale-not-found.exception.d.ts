import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class SaleNotFoundException extends DomainException {
    readonly code = "SALE_NOT_FOUND";
    constructor(identifier?: string);
}
