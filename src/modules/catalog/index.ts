// Módulo Catalog — API pública do módulo.
export { CatalogModule } from './catalog.module.js';

// Domínio
export {
  Product,
  type ProductProps,
} from './domain/entities/product.entity.js';
export {
  Category,
  type CategoryProps,
} from './domain/entities/category.entity.js';
export { ProductType } from './domain/enums/product-type.enum.js';
export { UnitOfMeasure } from './domain/enums/unit-of-measure.enum.js';
export { ProductCode } from './domain/value-objects/product-code.vo.js';
export { ProductPrice } from './domain/value-objects/product-price.vo.js';
export { Barcode } from './domain/value-objects/barcode.vo.js';
export {
  ProductCreated,
  ProductUpdated,
} from './domain/events/product.events.js';
export {
  PRODUCT_REPOSITORY,
  type ProductRepository,
} from './domain/repositories/product.repository.js';
export {
  CATEGORY_REPOSITORY,
  type CategoryRepository,
} from './domain/repositories/category.repository.js';
export { ProductNotFoundException } from './domain/exceptions/product-not-found.exception.js';
export { ProductAlreadyExistsException } from './domain/exceptions/product-already-exists.exception.js';
export { CategoryNotFoundException } from './domain/exceptions/category-not-found.exception.js';
export { CategoryAlreadyExistsException } from './domain/exceptions/category-already-exists.exception.js';

// Application
export type { ProductFilter } from './application/interfaces/product-filter.interface.js';
export { CreateProductUseCase } from './application/use-cases/create-product/create-product.use-case.js';
export type { CreateProductInput } from './application/use-cases/create-product/create-product.input.js';
export { UpdateProductUseCase } from './application/use-cases/update-product/update-product.use-case.js';
export type {
  UpdateProductInput,
  UpdateProductCommand,
} from './application/use-cases/update-product/update-product.input.js';
export { FindProductByIdUseCase } from './application/use-cases/find-product-by-id/find-product-by-id.use-case.js';
export { ListProductsUseCase } from './application/use-cases/list-products/list-products.use-case.js';
export { ActivateProductUseCase } from './application/use-cases/activate-product/activate-product.use-case.js';
export { DeactivateProductUseCase } from './application/use-cases/deactivate-product/deactivate-product.use-case.js';
export { CreateCategoryUseCase } from './application/use-cases/create-category/create-category.use-case.js';
export { ListCategoriesUseCase } from './application/use-cases/list-categories/list-categories.use-case.js';
export { ProductResponseMapper } from './application/mappers/product-response.mapper.js';
export { CategoryResponseMapper } from './application/mappers/category-response.mapper.js';

// Presentation
export { CatalogPolicy } from './presentation/http/policies/catalog.policy.js';
export type {
  ProductResponse,
  ProductListResponse,
} from './presentation/http/dtos/responses/product.response.js';
export type { CategoryResponse } from './presentation/http/dtos/responses/category.response.js';
