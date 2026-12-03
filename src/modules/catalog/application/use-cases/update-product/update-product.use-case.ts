import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import type { Product } from '../../../domain/entities/product.entity.js';
import { ProductAlreadyExistsException } from '../../../domain/exceptions/product-already-exists.exception.js';
import { ProductNotFoundException } from '../../../domain/exceptions/product-not-found.exception.js';
import {
  PRODUCT_REPOSITORY,
  type ProductRepository,
} from '../../../domain/repositories/product.repository.js';
import type { UpdateProductCommand } from './update-product.input.js';

/**
 * Use Case — actualizar produto.
 * Nota: `code`, `productType` e `unitOfMeasure` não são alteráveis
 * (estáveis para efeitos de facturas e SAF-T).
 */
@Injectable()
export class UpdateProductUseCase implements UseCase<UpdateProductCommand, Product> {
  constructor(
    @Inject(PRODUCT_REPOSITORY) private readonly products: ProductRepository,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(command: UpdateProductCommand): Promise<Product> {
    const companyId = this.context.requireUser().companyId;
    const product = await this.products.findById(command.id, companyId);
    if (!product) throw new ProductNotFoundException(command.id);

    const { changes } = command;
    if (changes.barcode) {
      const duplicate = await this.products.findByBarcode(changes.barcode, companyId);
      if (duplicate && duplicate.id !== command.id) {
        throw new ProductAlreadyExistsException(
          'código de barras',
          changes.barcode,
        );
      }
    }
    product.update(changes);

    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.products.save(product, ctx);
      await this.outbox.record(product.pullDomainEvents(), ctx);
    });

    const updated = await this.products.findById(command.id, companyId);
    if (!updated) throw new ProductNotFoundException(command.id);
    return updated;
  }
}
