import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class CompanyNotFoundException extends DomainException {
    readonly code = "COMPANY_NOT_FOUND";
    constructor();
}
