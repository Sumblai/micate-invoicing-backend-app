import { BaseDomainEvent } from '../../../../core/domain/domain-event.js';
export interface SaleLineSnapshot {
    readonly productId: string;
    readonly productCode: string;
    readonly quantity: number;
    readonly unitPrice: number;
    readonly lineTotal: number;
}
export declare class SaleRegistered extends BaseDomainEvent<{
    companyId: string;
    operatorId: string;
    total: number;
    lines: SaleLineSnapshot[];
}> {
    readonly aggregateId: string;
    readonly payload: {
        companyId: string;
        operatorId: string;
        total: number;
        lines: SaleLineSnapshot[];
    };
    readonly eventName = "SaleRegistered";
    readonly aggregateType = "Sale";
    constructor(aggregateId: string, payload: {
        companyId: string;
        operatorId: string;
        total: number;
        lines: SaleLineSnapshot[];
    });
}
export declare class SaleCancelled extends BaseDomainEvent<{
    companyId: string;
    saleNumber: number;
    reason: string | null;
    lines: SaleLineSnapshot[];
}> {
    readonly aggregateId: string;
    readonly payload: {
        companyId: string;
        saleNumber: number;
        reason: string | null;
        lines: SaleLineSnapshot[];
    };
    readonly eventName = "SaleCancelled";
    readonly aggregateType = "Sale";
    constructor(aggregateId: string, payload: {
        companyId: string;
        saleNumber: number;
        reason: string | null;
        lines: SaleLineSnapshot[];
    });
}
