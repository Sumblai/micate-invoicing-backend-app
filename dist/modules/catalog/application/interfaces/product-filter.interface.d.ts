import type { ProductType } from '../../domain/enums/product-type.enum.js';
export interface ProductFilter {
    readonly search?: string;
    readonly categoryId?: string;
    readonly productType?: ProductType;
    readonly active?: boolean;
}
