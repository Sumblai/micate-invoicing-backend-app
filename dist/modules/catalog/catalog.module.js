"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatalogModule = void 0;
const common_1 = require("@nestjs/common");
const create_category_use_case_js_1 = require("./application/use-cases/create-category/create-category.use-case.js");
const create_product_use_case_js_1 = require("./application/use-cases/create-product/create-product.use-case.js");
const activate_product_use_case_js_1 = require("./application/use-cases/activate-product/activate-product.use-case.js");
const deactivate_product_use_case_js_1 = require("./application/use-cases/deactivate-product/deactivate-product.use-case.js");
const find_product_by_id_use_case_js_1 = require("./application/use-cases/find-product-by-id/find-product-by-id.use-case.js");
const list_categories_use_case_js_1 = require("./application/use-cases/list-categories/list-categories.use-case.js");
const list_products_use_case_js_1 = require("./application/use-cases/list-products/list-products.use-case.js");
const update_product_use_case_js_1 = require("./application/use-cases/update-product/update-product.use-case.js");
const category_repository_js_1 = require("./domain/repositories/category.repository.js");
const product_repository_js_1 = require("./domain/repositories/product.repository.js");
const category_repository_impl_js_1 = require("./infrastructure/persistence/repositories/category.repository.impl.js");
const product_repository_impl_js_1 = require("./infrastructure/persistence/repositories/product.repository.impl.js");
const categories_controller_js_1 = require("./presentation/http/controllers/categories.controller.js");
const products_controller_js_1 = require("./presentation/http/controllers/products.controller.js");
const catalog_policy_js_1 = require("./presentation/http/policies/catalog.policy.js");
let CatalogModule = class CatalogModule {
};
exports.CatalogModule = CatalogModule;
exports.CatalogModule = CatalogModule = __decorate([
    (0, common_1.Module)({
        controllers: [products_controller_js_1.ProductsController, categories_controller_js_1.CategoriesController],
        providers: [
            create_product_use_case_js_1.CreateProductUseCase,
            update_product_use_case_js_1.UpdateProductUseCase,
            find_product_by_id_use_case_js_1.FindProductByIdUseCase,
            list_products_use_case_js_1.ListProductsUseCase,
            activate_product_use_case_js_1.ActivateProductUseCase,
            deactivate_product_use_case_js_1.DeactivateProductUseCase,
            create_category_use_case_js_1.CreateCategoryUseCase,
            list_categories_use_case_js_1.ListCategoriesUseCase,
            product_repository_impl_js_1.ProductRepositoryImpl,
            category_repository_impl_js_1.CategoryRepositoryImpl,
            { provide: product_repository_js_1.PRODUCT_REPOSITORY, useExisting: product_repository_impl_js_1.ProductRepositoryImpl },
            { provide: category_repository_js_1.CATEGORY_REPOSITORY, useExisting: category_repository_impl_js_1.CategoryRepositoryImpl },
            catalog_policy_js_1.CatalogPolicy,
        ],
        exports: [
            product_repository_js_1.PRODUCT_REPOSITORY,
            category_repository_js_1.CATEGORY_REPOSITORY,
            find_product_by_id_use_case_js_1.FindProductByIdUseCase,
            list_products_use_case_js_1.ListProductsUseCase,
        ],
    })
], CatalogModule);
//# sourceMappingURL=catalog.module.js.map