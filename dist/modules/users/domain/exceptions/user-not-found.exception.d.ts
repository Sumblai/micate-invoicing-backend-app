import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class UserNotFoundException extends DomainException {
    readonly code = "USER_NOT_FOUND";
    constructor(identifier?: string);
}
