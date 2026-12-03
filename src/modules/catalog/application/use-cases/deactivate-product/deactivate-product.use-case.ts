import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import type { Product } from '../../../domain/entities/product.entity.js';
import { ProductNotFoundException } from '../../../domain/exceptions/product-not-found.exception.js';
import {
  PRODUCT_REPOSITORY,
  type ProductRepository,
} from '../../../domain/repositories/product.repository.js';

/**
 * Use Case — desactivar produto.
 * Sem eliminação: os produtos já usados em facturas têm de se manter
 * (rastreabilidade fiscal e SAF-T).
 */
@Injectable()
export class DeactivateProductUseCase implements UseCase<string, Product> {
  constructor(
    @Inject(PRODUCT_REPOSITORY) private readonly products: ProductRepository,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(id: string): Promise<Product> {
    const companyId = this.context.requireUser().companyId;
    const product = await this.products.findById(id, companyId);
    if (!product) throw new ProductNotFoundException(id);

    product.deactivate();
    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.products.save(product, ctx);
      await this.outbox.record(product.pullDomainEvents(), ctx);
    });

    const updated = await this.products.findById(id, companyId);
    if (!updated) throw new ProductNotFoundException(id);
    return updated;
  }
}
