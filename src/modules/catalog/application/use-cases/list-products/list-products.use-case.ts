import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { Product } from '../../../domain/entities/product.entity.js';
import type { ProductFilter } from '../../interfaces/product-filter.interface.js';
import {
  PRODUCT_REPOSITORY,
  type ProductRepository,
} from '../../../domain/repositories/product.repository.js';

/** Use Case — listar produtos com filtros opcionais. */
@Injectable()
export class ListProductsUseCase implements UseCase<ProductFilter, Product[]> {
  constructor(
    @Inject(PRODUCT_REPOSITORY) private readonly products: ProductRepository,
    private readonly context: AuthenticationContext,
  ) {}

  execute(filter?: ProductFilter): Promise<Product[]> {
    const companyId = this.context.requireUser().companyId;
    return this.products.findAll(companyId, filter);
  }
}
