import type { TransactionContext } from '../../../../core/application/ports/transaction-context.js';
import type { ProductFilter } from '../../application/interfaces/product-filter.interface.js';
import type { Product } from '../entities/product.entity.js';

export const PRODUCT_REPOSITORY = 'PRODUCT_REPOSITORY';

/** Porta do repositório de produtos. */
export interface ProductRepository {
  findById(id: string, companyId: string): Promise<Product | null>;
  findByCode(code: string, companyId: string): Promise<Product | null>;
  findByBarcode(barcode: string, companyId: string): Promise<Product | null>;
  findAll(companyId: string, filter?: ProductFilter): Promise<Product[]>;
  save(product: Product, ctx: TransactionContext): Promise<void>;
}
