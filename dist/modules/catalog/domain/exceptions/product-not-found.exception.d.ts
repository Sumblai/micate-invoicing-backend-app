import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class ProductNotFoundException extends DomainException {
    readonly code = "PRODUCT_NOT_FOUND";
    constructor(identifier?: string);
}
