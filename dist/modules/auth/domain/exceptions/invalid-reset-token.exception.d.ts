import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class InvalidResetTokenException extends DomainException {
    readonly code = "INVALID_TOKEN";
    constructor();
}
