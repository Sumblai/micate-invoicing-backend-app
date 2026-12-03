import { Module } from '@nestjs/common';
import { CreateCategoryUseCase } from './application/use-cases/create-category/create-category.use-case.js';
import { CreateProductUseCase } from './application/use-cases/create-product/create-product.use-case.js';
import { ActivateProductUseCase } from './application/use-cases/activate-product/activate-product.use-case.js';
import { DeactivateProductUseCase } from './application/use-cases/deactivate-product/deactivate-product.use-case.js';
import { FindProductByIdUseCase } from './application/use-cases/find-product-by-id/find-product-by-id.use-case.js';
import { ListCategoriesUseCase } from './application/use-cases/list-categories/list-categories.use-case.js';
import { ListProductsUseCase } from './application/use-cases/list-products/list-products.use-case.js';
import { UpdateProductUseCase } from './application/use-cases/update-product/update-product.use-case.js';
import { CATEGORY_REPOSITORY } from './domain/repositories/category.repository.js';
import { PRODUCT_REPOSITORY } from './domain/repositories/product.repository.js';
import { CategoryRepositoryImpl } from './infrastructure/persistence/repositories/category.repository.impl.js';
import { ProductRepositoryImpl } from './infrastructure/persistence/repositories/product.repository.impl.js';
import { CategoriesController } from './presentation/http/controllers/categories.controller.js';
import { ProductsController } from './presentation/http/controllers/products.controller.js';
import { CatalogPolicy } from './presentation/http/policies/catalog.policy.js';

/**
 * Módulo Catalog — produtos e categorias do catálogo.
 *
 * Estrutura (Clean Architecture):
 * - domain/        → entidades Product (agregado) e Category, enums
 *                    (SAF-T: ProductType, UnitOfMeasure), VOs, eventos,
 *                    portas, excepções
 * - application/   → use cases (um por pasta, com *.input.ts), interfaces,
 *                    mappers de resposta
 * - infrastructure/→ persistência Prisma (repositórios + mappers)
 * - presentation/  → http/ (controllers, dtos class-validator, policy)
 */
@Module({
  controllers: [ProductsController, CategoriesController],
  providers: [
    // Use cases
    CreateProductUseCase,
    UpdateProductUseCase,
    FindProductByIdUseCase,
    ListProductsUseCase,
    ActivateProductUseCase,
    DeactivateProductUseCase,
    CreateCategoryUseCase,
    ListCategoriesUseCase,
    // Infraestrutura
    ProductRepositoryImpl,
    CategoryRepositoryImpl,
    { provide: PRODUCT_REPOSITORY, useExisting: ProductRepositoryImpl },
    { provide: CATEGORY_REPOSITORY, useExisting: CategoryRepositoryImpl },
    // Políticas
    CatalogPolicy,
  ],
  exports: [
    PRODUCT_REPOSITORY,
    CATEGORY_REPOSITORY,
    FindProductByIdUseCase,
    ListProductsUseCase,
  ],
})
export class CatalogModule {}
