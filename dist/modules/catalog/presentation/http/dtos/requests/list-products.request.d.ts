import { ProductType } from '../../../../domain/enums/product-type.enum.js';
export declare class ListProductsQueryDto {
    search?: string;
    categoryId?: string;
    productType?: ProductType;
    active?: boolean;
}
