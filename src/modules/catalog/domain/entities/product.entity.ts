import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';
import { ProductType } from '../enums/product-type.enum.js';
import { UnitOfMeasure } from '../enums/unit-of-measure.enum.js';
import {
  ProductCreated,
  ProductUpdated,
} from '../events/product.events.js';
import { Barcode } from '../value-objects/barcode.vo.js';
import { ProductCode } from '../value-objects/product-code.vo.js';
import { ProductPrice } from '../value-objects/product-price.vo.js';

export interface ProductProps {
  companyId: string;
  code: ProductCode;
  name: string;
  description: string | null;
  barcode: Barcode | null;
  productType: ProductType;
  unitOfMeasure: UnitOfMeasure;
  categoryId: string | null;
  purchasePrice: ProductPrice;
  salePrice: ProductPrice;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Entidade Product (agregado) — produto do catálogo.
 *
 * Nota fiscal: `code` corresponde ao ProductCode do SAF-T(AO) e é usado
 * em facturas e no ficheiro de inventário — não deve mudar.
 */
export class Product extends AggregateRoot {
  private constructor(
    private props: ProductProps,
    private readonly _id: string,
  ) {
    super();
  }

  static create(input: {
    id: string;
    companyId: string;
    code: string;
    name: string;
    description?: string | null;
    barcode?: string | null;
    productType: string;
    unitOfMeasure: string;
    categoryId?: string | null;
    purchasePrice: number;
    salePrice: number;
  }): Product {
    const product = new Product(
      {
        companyId: input.companyId,
        code: ProductCode.create(input.code),
        name: input.name.trim(),
        description: input.description ?? null,
        barcode: input.barcode ? Barcode.create(input.barcode) : null,
        productType: input.productType as ProductType,
        unitOfMeasure: input.unitOfMeasure as UnitOfMeasure,
        categoryId: input.categoryId ?? null,
        purchasePrice: ProductPrice.create(input.purchasePrice),
        salePrice: ProductPrice.create(input.salePrice),
        active: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      input.id,
    );
    product.raise(
      new ProductCreated(input.id, {
        companyId: input.companyId,
        code: input.code.trim(),
        name: input.name.trim(),
        salePrice: input.salePrice,
      }),
    );
    return product;
  }

  static rehydrate(props: ProductProps, id: string): Product {
    return new Product(props, id);
  }

  update(input: {
    name?: string;
    description?: string | null;
    barcode?: string | null;
    categoryId?: string | null;
    purchasePrice?: number;
    salePrice?: number;
  }): void {
    const changes: Record<string, unknown> = {};
    if (input.name !== undefined) {
      this.props.name = input.name.trim();
      changes['name'] = this.props.name;
    }
    if (input.description !== undefined) {
      this.props.description = input.description;
      changes['description'] = input.description;
    }
    if (input.barcode !== undefined) {
      this.props.barcode = input.barcode ? Barcode.create(input.barcode) : null;
      changes['barcode'] = input.barcode;
    }
    if (input.categoryId !== undefined) {
      this.props.categoryId = input.categoryId;
      changes['categoryId'] = input.categoryId;
    }
    if (input.purchasePrice !== undefined) {
      this.props.purchasePrice = ProductPrice.create(input.purchasePrice);
      changes['purchasePrice'] = input.purchasePrice;
    }
    if (input.salePrice !== undefined) {
      this.props.salePrice = ProductPrice.create(input.salePrice);
      changes['salePrice'] = input.salePrice;
    }
    if (Object.keys(changes).length === 0) return;
    this.props.updatedAt = new Date();
    this.raise(new ProductUpdated(this._id, { changes }));
  }

  activate(): void {
    if (this.props.active) return;
    this.props.active = true;
    this.touch();
    this.raise(new ProductUpdated(this._id, { changes: { active: true } }));
  }

  deactivate(): void {
    if (!this.props.active) return;
    this.props.active = false;
    this.touch();
    this.raise(new ProductUpdated(this._id, { changes: { active: false } }));
  }

  private touch(): void {
    this.props.updatedAt = new Date();
  }

  get id(): string {
    return this._id;
  }

  get state(): Readonly<ProductProps> {
    return this.props;
  }
}
