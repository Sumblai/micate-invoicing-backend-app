import { MovementType } from '../../../../domain/enums/movement-type.enum.js';
export declare class RegisterStockMovementDto {
    productId: string;
    type: MovementType;
    quantity: number;
    reason?: string;
    userId?: string;
}
export declare class AdjustStockDto {
    productId: string;
    countedQuantity: number;
    reason?: string;
    userId?: string;
}
export declare class SetMinimumQuantityDto {
    productId: string;
    minQuantity: number;
}
