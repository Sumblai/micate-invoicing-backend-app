import type { ProductType } from '../../domain/enums/product-type.enum.js';

/** Filtros de listagem de produtos. */
export interface ProductFilter {
  readonly search?: string;
  readonly categoryId?: string;
  readonly productType?: ProductType;
  readonly active?: boolean;
}
