import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import { ID_GENERATOR_PORT } from '../../../../../core/application/ports/id-generator.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import { Category } from '../../../domain/entities/category.entity.js';
import { CategoryAlreadyExistsException } from '../../../domain/exceptions/category-already-exists.exception.js';
import {
  CATEGORY_REPOSITORY,
  type CategoryRepository,
} from '../../../domain/repositories/category.repository.js';
import type { CreateCategoryInput } from './create-category.input.js';

/** Use Case — criação de categoria de produtos (da empresa autenticada). */
@Injectable()
export class CreateCategoryUseCase
  implements UseCase<CreateCategoryInput, Category>
{
  constructor(
    @Inject(CATEGORY_REPOSITORY)
    private readonly categories: CategoryRepository,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(ID_GENERATOR_PORT) private readonly ids: IdGeneratorPort,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: CreateCategoryInput): Promise<Category> {
    const companyId = this.context.requireUser().companyId;
    const name = input.name.trim();
    const existing = await this.categories.findByName(name, companyId);
    if (existing) {
      throw new CategoryAlreadyExistsException(name);
    }

    const category = Category.create({
      id: this.ids.generate(),
      companyId,
      name,
      description: input.description ?? null,
    });

    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.categories.save(category, ctx);
    });

    return category;
  }
}
