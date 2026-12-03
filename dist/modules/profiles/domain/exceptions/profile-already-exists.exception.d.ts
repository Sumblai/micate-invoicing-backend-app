import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class ProfileAlreadyExistsException extends DomainException {
    readonly code = "PROFILE_ALREADY_EXISTS";
    constructor(name: string);
}
