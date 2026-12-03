import type { Product } from '../../domain/entities/product.entity.js';
import type { ProductResponse } from '../../presentation/http/dtos/responses/product.response.js';

/** Mapper — entidade Product → resposta da API. */
export class ProductResponseMapper {
  static toResponse(product: Product): ProductResponse {
    const state = product.state;
    return {
      id: product.id,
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
      createdAt: state.createdAt,
      updatedAt: state.updatedAt,
    };
  }

  static toResponseList(products: Product[]): ProductResponse[] {
    return products.map((product) => this.toResponse(product));
  }
}
