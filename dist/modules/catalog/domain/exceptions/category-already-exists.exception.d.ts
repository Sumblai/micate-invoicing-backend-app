import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class CategoryAlreadyExistsException extends DomainException {
    readonly code = "CATEGORY_ALREADY_EXISTS";
    constructor(name: string);
}
