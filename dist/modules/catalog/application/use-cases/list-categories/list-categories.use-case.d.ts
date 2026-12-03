import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { Category } from '../../../domain/entities/category.entity.js';
import { type CategoryRepository } from '../../../domain/repositories/category.repository.js';
export declare class ListCategoriesUseCase implements UseCase<void, Category[]> {
    private readonly categories;
    private readonly context;
    constructor(categories: CategoryRepository, context: AuthenticationContext);
    execute(): Promise<Category[]>;
}
