import { StockItem } from '../../../domain/entities/stock-item.entity.js';
export interface StockItemRow {
    id: string;
    companyId: string;
    productId: string;
    quantity: unknown;
    minQuantity: unknown;
    updatedAt: Date;
}
export declare class StockItemPersistenceMapper {
    static toDomain(row: StockItemRow): StockItem;
    static toPersistence(item: StockItem): {
        companyId: string;
        productId: string;
        quantity: number;
        minQuantity: number;
        updatedAt: Date;
    };
}
