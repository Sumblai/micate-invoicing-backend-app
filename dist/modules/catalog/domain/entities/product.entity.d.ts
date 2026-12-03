import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';
import { ProductType } from '../enums/product-type.enum.js';
import { UnitOfMeasure } from '../enums/unit-of-measure.enum.js';
import { Barcode } from '../value-objects/barcode.vo.js';
import { ProductCode } from '../value-objects/product-code.vo.js';
import { ProductPrice } from '../value-objects/product-price.vo.js';
export interface ProductProps {
    companyId: string;
    code: ProductCode;
    name: string;
    description: string | null;
    barcode: Barcode | null;
    productType: ProductType;
    unitOfMeasure: UnitOfMeasure;
    categoryId: string | null;
    purchasePrice: ProductPrice;
    salePrice: ProductPrice;
    active: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export declare class Product extends AggregateRoot {
    private props;
    private readonly _id;
    private constructor();
    static create(input: {
        id: string;
        companyId: string;
        code: string;
        name: string;
        description?: string | null;
        barcode?: string | null;
        productType: string;
        unitOfMeasure: string;
        categoryId?: string | null;
        purchasePrice: number;
        salePrice: number;
    }): Product;
    static rehydrate(props: ProductProps, id: string): Product;
    update(input: {
        name?: string;
        description?: string | null;
        barcode?: string | null;
        categoryId?: string | null;
        purchasePrice?: number;
        salePrice?: number;
    }): void;
    activate(): void;
    deactivate(): void;
    private touch;
    get id(): string;
    get state(): Readonly<ProductProps>;
}
