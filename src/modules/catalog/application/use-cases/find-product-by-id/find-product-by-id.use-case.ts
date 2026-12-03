import { Inject, Injectable } from '@nestjs/common';
import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { Product } from '../../../domain/entities/product.entity.js';
import { ProductNotFoundException } from '../../../domain/exceptions/product-not-found.exception.js';
import {
  PRODUCT_REPOSITORY,
  type ProductRepository,
} from '../../../domain/repositories/product.repository.js';

export interface FindProductByIdInput {
  readonly id: string;
  /** Empresa (tenant); quando omitido, usa a do utilizador autenticado. */
  readonly companyId?: string;
}

/** Use Case — obter um produto pelo id (isolado por empresa). */
@Injectable()
export class FindProductByIdUseCase
  implements UseCase<FindProductByIdInput, Product>
{
  constructor(
    @Inject(PRODUCT_REPOSITORY) private readonly products: ProductRepository,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: FindProductByIdInput): Promise<Product> {
    const companyId =
      input.companyId ?? this.context.requireUser().companyId;
    const product = await this.products.findById(input.id, companyId);
    if (!product) throw new ProductNotFoundException(input.id);
    return product;
  }
}
