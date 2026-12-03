import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { Product } from '../../../domain/entities/product.entity.js';
import type { ProductFilter } from '../../interfaces/product-filter.interface.js';
import { type ProductRepository } from '../../../domain/repositories/product.repository.js';
export declare class ListProductsUseCase implements UseCase<ProductFilter, Product[]> {
    private readonly products;
    private readonly context;
    constructor(products: ProductRepository, context: AuthenticationContext);
    execute(filter?: ProductFilter): Promise<Product[]>;
}
