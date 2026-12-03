import { BaseDomainEvent } from '../../../../core/domain/domain-event.js';
export declare class ProductCreated extends BaseDomainEvent<{
    companyId: string;
    code: string;
    name: string;
    salePrice: number;
}> {
    readonly aggregateId: string;
    readonly payload: {
        companyId: string;
        code: string;
        name: string;
        salePrice: number;
    };
    readonly eventName = "ProductCreated";
    readonly aggregateType = "Product";
    constructor(aggregateId: string, payload: {
        companyId: string;
        code: string;
        name: string;
        salePrice: number;
    });
}
export declare class ProductUpdated extends BaseDomainEvent<{
    changes: Record<string, unknown>;
}> {
    readonly aggregateId: string;
    readonly payload: {
        changes: Record<string, unknown>;
    };
    readonly eventName = "ProductUpdated";
    readonly aggregateType = "Product";
    constructor(aggregateId: string, payload: {
        changes: Record<string, unknown>;
    });
}
