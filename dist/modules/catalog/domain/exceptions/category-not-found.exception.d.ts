import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class CategoryNotFoundException extends DomainException {
    readonly code = "CATEGORY_NOT_FOUND";
    constructor(identifier?: string);
}
