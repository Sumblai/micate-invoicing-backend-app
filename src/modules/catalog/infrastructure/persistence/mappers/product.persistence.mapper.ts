import { Product } from '../../../domain/entities/product.entity.js';
import { ProductType } from '../../../domain/enums/product-type.enum.js';
import { UnitOfMeasure } from '../../../domain/enums/unit-of-measure.enum.js';
import { Barcode } from '../../../domain/value-objects/barcode.vo.js';
import { ProductCode } from '../../../domain/value-objects/product-code.vo.js';
import { ProductPrice } from '../../../domain/value-objects/product-price.vo.js';

export interface ProductRow {
  id: string;
  companyId: string;
  code: string;
  name: string;
  description: string | null;
  barcode: string | null;
  productType: string;
  unitOfMeasure: string;
  categoryId: string | null;
  purchasePrice: unknown;
  salePrice: unknown;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/** Mapper — linha da BD ↔ entidade de domínio. */
export class ProductPersistenceMapper {
  static toDomain(row: ProductRow): Product {
    return Product.rehydrate(
      {
        companyId: row.companyId,
        code: ProductCode.create(row.code),
        name: row.name,
        description: row.description,
        barcode: row.barcode ? Barcode.create(row.barcode) : null,
        productType: row.productType as ProductType,
        unitOfMeasure: row.unitOfMeasure as UnitOfMeasure,
        categoryId: row.categoryId,
        purchasePrice: ProductPrice.create(Number(row.purchasePrice)),
        salePrice: ProductPrice.create(Number(row.salePrice)),
        active: row.active,
        createdAt: row.createdAt,
        updatedAt: row.updatedAt,
      },
      row.id,
    );
  }

  static toPersistence(product: Product): {
    companyId: string;
    code: string;
    name: string;
    description: string | null;
    barcode: string | null;
    productType: string;
    unitOfMeasure: string;
    categoryId: string | null;
    purchasePrice: number;
    salePrice: number;
    active: boolean;
    updatedAt: Date;
  } {
    const state = product.state;
    return {
      companyId: state.companyId,
      code: state.code.value,
      name: state.name,
      description: state.description,
      barcode: state.barcode?.value ?? null,
      productType: state.productType,
      unitOfMeasure: state.unitOfMeasure,
      categoryId: state.categoryId,
      purchasePrice: state.purchasePrice.value,
      salePrice: state.salePrice.value,
      active: state.active,
      updatedAt: state.updatedAt,
    };
  }
}
