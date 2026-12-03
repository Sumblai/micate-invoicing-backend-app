import type { Product } from '../../domain/entities/product.entity.js';
import type { ProductResponse } from '../../presentation/http/dtos/responses/product.response.js';
export declare class ProductResponseMapper {
    static toResponse(product: Product): ProductResponse;
    static toResponseList(products: Product[]): ProductResponse[];
}
