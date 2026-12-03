import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';
import { type MovementType } from '../enums/movement-type.enum.js';
import { Quantity } from '../value-objects/quantity.vo.js';
export interface StockItemProps {
    companyId: string;
    productId: string;
    quantity: Quantity;
    minQuantity: Quantity;
    updatedAt: Date;
}
export declare class StockItem extends AggregateRoot {
    private props;
    private readonly _id;
    private constructor();
    static create(input: {
        id: string;
        companyId: string;
        productId: string;
        minQuantity?: number;
    }): StockItem;
    static rehydrate(props: StockItemProps, id: string): StockItem;
    applyMovement(type: MovementType, quantity: Quantity): number;
    adjustTo(countedQuantity: Quantity): number;
    setMinQuantity(minQuantity: Quantity): void;
    private setQuantity;
    private raiseLowStockIfBelowMinimum;
    private touch;
    get id(): string;
    get state(): Readonly<StockItemProps>;
}
