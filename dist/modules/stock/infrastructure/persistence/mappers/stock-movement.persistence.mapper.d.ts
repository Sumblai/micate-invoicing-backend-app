import { StockMovement } from '../../../domain/entities/stock-movement.entity.js';
export interface StockMovementRow {
    id: string;
    companyId: string;
    productId: string;
    type: string;
    quantity: unknown;
    reason: string | null;
    referenceId: string | null;
    userId: string | null;
    createdAt: Date;
}
export declare class StockMovementPersistenceMapper {
    static toDomain(row: StockMovementRow): StockMovement;
}
