import type { ProductType } from '../../../../domain/enums/product-type.enum.js';
import type { UnitOfMeasure } from '../../../../domain/enums/unit-of-measure.enum.js';

/** Response — produto do catálogo. */
export interface ProductResponse {
  readonly id: string;
  readonly code: string;
  readonly name: string;
  readonly description: string | null;
  readonly barcode: string | null;
  readonly productType: ProductType;
  readonly unitOfMeasure: UnitOfMeasure;
  readonly categoryId: string | null;
  readonly purchasePrice: number;
  readonly salePrice: number;
  readonly active: boolean;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

/** Response — lista de produtos. */
export interface ProductListResponse {
  readonly items: ProductResponse[];
  readonly total: number;
}

