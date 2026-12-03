import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class InsufficientStockException extends DomainException {
    readonly code = "INSUFFICIENT_STOCK";
    constructor(productId: string, available: number, requested: number);
}
