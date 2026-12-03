import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { Category } from '../../../domain/entities/category.entity.js';
import {
  CATEGORY_REPOSITORY,
  type CategoryRepository,
} from '../../../domain/repositories/category.repository.js';

/** Use Case — listar categorias de produtos. */
@Injectable()
export class ListCategoriesUseCase implements UseCase<void, Category[]> {
  constructor(
    @Inject(CATEGORY_REPOSITORY)
    private readonly categories: CategoryRepository,
    private readonly context: AuthenticationContext,
  ) {}

  execute(): Promise<Category[]> {
    const companyId = this.context.requireUser().companyId;
    return this.categories.findAll(companyId);
  }
}
