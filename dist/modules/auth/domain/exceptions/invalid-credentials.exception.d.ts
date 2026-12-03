import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class InvalidCredentialsException extends DomainException {
    readonly code = "INVALID_CREDENTIALS";
    constructor();
}
