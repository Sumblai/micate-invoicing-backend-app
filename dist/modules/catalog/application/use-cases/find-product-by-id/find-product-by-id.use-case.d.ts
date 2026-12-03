import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { Product } from '../../../domain/entities/product.entity.js';
import { type ProductRepository } from '../../../domain/repositories/product.repository.js';
export interface FindProductByIdInput {
    readonly id: string;
    readonly companyId?: string;
}
export declare class FindProductByIdUseCase implements UseCase<FindProductByIdInput, Product> {
    private readonly products;
    private readonly context;
    constructor(products: ProductRepository, context: AuthenticationContext);
    execute(input: FindProductByIdInput): Promise<Product>;
}
