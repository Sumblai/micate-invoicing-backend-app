import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class EstablishmentNotFoundException extends DomainException {
    readonly code = "ESTABLISHMENT_NOT_FOUND";
    constructor(identifier?: string);
}
