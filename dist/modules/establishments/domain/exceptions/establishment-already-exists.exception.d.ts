import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class EstablishmentAlreadyExistsException extends DomainException {
    readonly code = "ESTABLISHMENT_ALREADY_EXISTS";
    constructor(code: string);
}
