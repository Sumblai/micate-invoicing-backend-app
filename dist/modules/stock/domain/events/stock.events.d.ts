import { BaseDomainEvent } from '../../../../core/domain/domain-event.js';
import type { MovementType } from '../enums/movement-type.enum.js';
export declare class StockMovementRegistered extends BaseDomainEvent<{
    productId: string;
    type: MovementType;
    quantity: number;
    resultingQuantity: number;
}> {
    readonly aggregateId: string;
    readonly payload: {
        productId: string;
        type: MovementType;
        quantity: number;
        resultingQuantity: number;
    };
    readonly eventName = "StockMovementRegistered";
    readonly aggregateType = "StockItem";
    constructor(aggregateId: string, payload: {
        productId: string;
        type: MovementType;
        quantity: number;
        resultingQuantity: number;
    });
}
export declare class StockLevelChanged extends BaseDomainEvent<{
    productId: string;
    quantity: number;
}> {
    readonly aggregateId: string;
    readonly payload: {
        productId: string;
        quantity: number;
    };
    readonly eventName = "StockLevelChanged";
    readonly aggregateType = "StockItem";
    constructor(aggregateId: string, payload: {
        productId: string;
        quantity: number;
    });
}
export declare class LowStockDetected extends BaseDomainEvent<{
    productId: string;
    quantity: number;
    minQuantity: number;
}> {
    readonly aggregateId: string;
    readonly payload: {
        productId: string;
        quantity: number;
        minQuantity: number;
    };
    readonly eventName = "LowStockDetected";
    readonly aggregateType = "StockItem";
    constructor(aggregateId: string, payload: {
        productId: string;
        quantity: number;
        minQuantity: number;
    });
}
