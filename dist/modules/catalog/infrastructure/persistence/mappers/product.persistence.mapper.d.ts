import { Product } from '../../../domain/entities/product.entity.js';
export interface ProductRow {
    id: string;
    companyId: string;
    code: string;
    name: string;
    description: string | null;
    barcode: string | null;
    productType: string;
    unitOfMeasure: string;
    categoryId: string | null;
    purchasePrice: unknown;
    salePrice: unknown;
    active: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export declare class ProductPersistenceMapper {
    static toDomain(row: ProductRow): Product;
    static toPersistence(product: Product): {
        companyId: string;
        code: string;
        name: string;
        description: string | null;
        barcode: string | null;
        productType: string;
        unitOfMeasure: string;
        categoryId: string | null;
        purchasePrice: number;
        salePrice: number;
        active: boolean;
        updatedAt: Date;
    };
}
