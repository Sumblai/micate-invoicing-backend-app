import { BaseDomainEvent } from '../../../../core/domain/domain-event.js';
export declare class CashRegisterOpened extends BaseDomainEvent<{
    companyId: string;
    openedBy: string;
    openingAmount: number;
}> {
    readonly aggregateId: string;
    readonly payload: {
        companyId: string;
        openedBy: string;
        openingAmount: number;
    };
    readonly eventName = "CashRegisterOpened";
    readonly aggregateType = "CashRegister";
    constructor(aggregateId: string, payload: {
        companyId: string;
        openedBy: string;
        openingAmount: number;
    });
}
export declare class CashRegisterClosed extends BaseDomainEvent<{
    closedBy: string;
    closingAmount: number;
    expectedAmount: number;
}> {
    readonly aggregateId: string;
    readonly payload: {
        closedBy: string;
        closingAmount: number;
        expectedAmount: number;
    };
    readonly eventName = "CashRegisterClosed";
    readonly aggregateType = "CashRegister";
    constructor(aggregateId: string, payload: {
        closedBy: string;
        closingAmount: number;
        expectedAmount: number;
    });
}
export declare class CashMovementRegistered extends BaseDomainEvent<{
    kind: string;
    amount: number;
    description: string;
}> {
    readonly aggregateId: string;
    readonly payload: {
        kind: string;
        amount: number;
        description: string;
    };
    readonly eventName = "CashMovementRegistered";
    readonly aggregateType = "CashRegister";
    constructor(aggregateId: string, payload: {
        kind: string;
        amount: number;
        description: string;
    });
}
