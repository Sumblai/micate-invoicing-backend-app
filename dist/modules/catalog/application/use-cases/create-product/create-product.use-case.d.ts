import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { Product } from '../../../domain/entities/product.entity.js';
import { type ProductRepository } from '../../../domain/repositories/product.repository.js';
import type { CreateProductInput } from './create-product.input.js';
export declare class CreateProductUseCase implements UseCase<CreateProductInput, Product> {
    private readonly products;
    private readonly unitOfWork;
    private readonly outbox;
    private readonly ids;
    private readonly context;
    constructor(products: ProductRepository, unitOfWork: UnitOfWorkPort, outbox: OutboxPort, ids: IdGeneratorPort, context: AuthenticationContext);
    execute(input: CreateProductInput): Promise<Product>;
}
