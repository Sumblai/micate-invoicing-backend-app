import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { Category } from '../../../domain/entities/category.entity.js';
import { type CategoryRepository } from '../../../domain/repositories/category.repository.js';
import type { CreateCategoryInput } from './create-category.input.js';
export declare class CreateCategoryUseCase implements UseCase<CreateCategoryInput, Category> {
    private readonly categories;
    private readonly unitOfWork;
    private readonly ids;
    private readonly context;
    constructor(categories: CategoryRepository, unitOfWork: UnitOfWorkPort, ids: IdGeneratorPort, context: AuthenticationContext);
    execute(input: CreateCategoryInput): Promise<Category>;
}
