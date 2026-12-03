import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class StockItemNotFoundException extends DomainException {
    readonly code = "STOCK_ITEM_NOT_FOUND";
    constructor(identifier?: string);
}
