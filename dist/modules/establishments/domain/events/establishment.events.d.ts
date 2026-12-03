import { BaseDomainEvent } from '../../../../core/domain/domain-event.js';
export declare class EstablishmentCreated extends BaseDomainEvent<{
    code: string;
    name: string;
}> {
    readonly aggregateId: string;
    readonly payload: {
        code: string;
        name: string;
    };
    readonly eventName = "EstablishmentCreated";
    readonly aggregateType = "Establishment";
    constructor(aggregateId: string, payload: {
        code: string;
        name: string;
    });
}
export declare class EstablishmentUpdated extends BaseDomainEvent<{
    changes: Record<string, unknown>;
}> {
    readonly aggregateId: string;
    readonly payload: {
        changes: Record<string, unknown>;
    };
    readonly eventName = "EstablishmentUpdated";
    readonly aggregateType = "Establishment";
    constructor(aggregateId: string, payload: {
        changes: Record<string, unknown>;
    });
}
