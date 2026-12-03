import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class ProfileNotFoundException extends DomainException {
    readonly code = "PROFILE_NOT_FOUND";
    constructor(identifier?: string);
}
