import { BaseDomainEvent } from '../../../../core/domain/domain-event.js';
export declare class CompanyConfigured extends BaseDomainEvent<{
    name: string;
    vatNumber: string;
    vatRegime: string;
}> {
    readonly aggregateId: string;
    readonly payload: {
        name: string;
        vatNumber: string;
        vatRegime: string;
    };
    readonly eventName = "CompanyConfigured";
    readonly aggregateType = "Company";
    constructor(aggregateId: string, payload: {
        name: string;
        vatNumber: string;
        vatRegime: string;
    });
}
