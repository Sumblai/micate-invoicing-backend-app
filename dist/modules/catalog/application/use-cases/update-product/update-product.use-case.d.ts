import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import type { Product } from '../../../domain/entities/product.entity.js';
import { type ProductRepository } from '../../../domain/repositories/product.repository.js';
import type { UpdateProductCommand } from './update-product.input.js';
export declare class UpdateProductUseCase implements UseCase<UpdateProductCommand, Product> {
    private readonly products;
    private readonly unitOfWork;
    private readonly outbox;
    private readonly context;
    constructor(products: ProductRepository, unitOfWork: UnitOfWorkPort, outbox: OutboxPort, context: AuthenticationContext);
    execute(command: UpdateProductCommand): Promise<Product>;
}
