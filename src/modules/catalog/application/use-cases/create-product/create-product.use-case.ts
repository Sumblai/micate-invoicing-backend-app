import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import { ID_GENERATOR_PORT } from '../../../../../core/application/ports/id-generator.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import { Product } from '../../../domain/entities/product.entity.js';
import { ProductAlreadyExistsException } from '../../../domain/exceptions/product-already-exists.exception.js';
import { ProductNotFoundException } from '../../../domain/exceptions/product-not-found.exception.js';
import {
  PRODUCT_REPOSITORY,
  type ProductRepository,
} from '../../../domain/repositories/product.repository.js';
import type { CreateProductInput } from './create-product.input.js';

/** Use Case — criação de produto no catálogo. */
@Injectable()
export class CreateProductUseCase implements UseCase<CreateProductInput, Product> {
  constructor(
    @Inject(PRODUCT_REPOSITORY) private readonly products: ProductRepository,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
    @Inject(ID_GENERATOR_PORT) private readonly ids: IdGeneratorPort,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: CreateProductInput): Promise<Product> {
    const companyId = this.context.requireUser().companyId;
    const code = input.code.trim();
    if (await this.products.findByCode(code, companyId)) {
      throw new ProductAlreadyExistsException('código', code);
    }
    if (input.barcode && (await this.products.findByBarcode(input.barcode, companyId))) {
      throw new ProductAlreadyExistsException('código de barras', input.barcode);
    }

    const product = Product.create({ id: this.ids.generate(), companyId, ...input });

    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.products.save(product, ctx);
      await this.outbox.record(product.pullDomainEvents(), ctx);
    });

    const created = await this.products.findById(product.id, companyId);
    if (!created) throw new ProductNotFoundException(product.id);
    return created;
  }
}
