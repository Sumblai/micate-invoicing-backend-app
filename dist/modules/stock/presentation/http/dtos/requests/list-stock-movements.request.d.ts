import { MovementType } from '../../../../domain/enums/movement-type.enum.js';
export declare class ListStockMovementsQueryDto {
    productId?: string;
    type?: MovementType;
    fromDate?: Date;
    toDate?: Date;
}
