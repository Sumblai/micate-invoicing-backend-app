import { ProductType } from '../../../../domain/enums/product-type.enum.js';
import { UnitOfMeasure } from '../../../../domain/enums/unit-of-measure.enum.js';
export declare class CreateProductDto {
    code: string;
    name: string;
    description?: string;
    barcode?: string | null;
    productType: ProductType;
    unitOfMeasure: UnitOfMeasure;
    categoryId?: string | null;
    purchasePrice: number;
    salePrice: number;
}
