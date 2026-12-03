import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class AgtCommunicationBlockedException extends DomainException {
    readonly code = "AGT_COMMUNICATION_BLOCKED";
    constructor();
}
