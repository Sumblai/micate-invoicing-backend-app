import { Sale } from '../../../domain/entities/sale.entity.js';
export interface SaleLineRow {
    id: string;
    productId: string;
    productCode: string;
    description: string;
    quantity: unknown;
    unitPrice: unknown;
    discountPercentage: unknown;
    lineTotal: unknown;
}
export interface SaleRow {
    id: string;
    companyId: string;
    number: number;
    operatorId: string;
    customerId: string | null;
    status: string;
    subtotal: unknown;
    discountTotal: unknown;
    total: unknown;
    paymentMethod: string;
    amountPaid: unknown;
    changeGiven: unknown;
    createdAt: Date;
    lines?: SaleLineRow[];
}
export declare class SalePersistenceMapper {
    static toDomain(row: SaleRow): Sale;
    private static lineToDomain;
}
