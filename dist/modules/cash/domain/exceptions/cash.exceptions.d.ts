import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class CashRegisterNotFoundException extends DomainException {
    readonly code = "CASH_REGISTER_NOT_FOUND";
    constructor();
}
export declare class CashRegisterAlreadyOpenException extends DomainException {
    readonly code = "CASH_REGISTER_ALREADY_OPEN";
    constructor();
}
export declare class CashRegisterNotOpenException extends DomainException {
    readonly code = "CASH_REGISTER_NOT_OPEN";
    constructor(message?: string);
}
export declare class InvalidCashMovementException extends DomainException {
    readonly code = "INVALID_CASH_MOVEMENT";
    constructor(message: string);
}
