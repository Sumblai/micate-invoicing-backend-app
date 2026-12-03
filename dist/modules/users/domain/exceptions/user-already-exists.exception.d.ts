import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class UserAlreadyExistsException extends DomainException {
    readonly code = "USER_ALREADY_EXISTS";
    constructor(email: string);
}
