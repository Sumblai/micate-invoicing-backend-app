import type { MovementType } from '../enums/movement-type.enum.js';
import { Quantity } from '../value-objects/quantity.vo.js';
export interface StockMovementProps {
    companyId: string;
    productId: string;
    type: MovementType;
    quantity: Quantity;
    reason: string | null;
    referenceId: string | null;
    userId: string | null;
    createdAt: Date;
}
export declare class StockMovement {
    private readonly props;
    private readonly _id;
    private constructor();
    static create(input: {
        id: string;
        companyId: string;
        productId: string;
        type: MovementType;
        quantity: number;
        reason?: string | null;
        referenceId?: string | null;
        userId?: string | null;
        createdAt?: Date;
    }): StockMovement;
    static rehydrate(props: StockMovementProps, id: string): StockMovement;
    get id(): string;
    get state(): Readonly<StockMovementProps>;
}
