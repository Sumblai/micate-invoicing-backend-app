"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsController = void 0;
const common_1 = require("@nestjs/common");
const authorization_1 = require("@nestjs/authorization");
const product_response_mapper_js_1 = require("../../../application/mappers/product-response.mapper.js");
const activate_product_use_case_js_1 = require("../../../application/use-cases/activate-product/activate-product.use-case.js");
const create_product_use_case_js_1 = require("../../../application/use-cases/create-product/create-product.use-case.js");
const deactivate_product_use_case_js_1 = require("../../../application/use-cases/deactivate-product/deactivate-product.use-case.js");
const find_product_by_id_use_case_js_1 = require("../../../application/use-cases/find-product-by-id/find-product-by-id.use-case.js");
const list_products_use_case_js_1 = require("../../../application/use-cases/list-products/list-products.use-case.js");
const update_product_use_case_js_1 = require("../../../application/use-cases/update-product/update-product.use-case.js");
const create_product_request_js_1 = require("../dtos/requests/create-product.request.js");
const list_products_request_js_1 = require("../dtos/requests/list-products.request.js");
const update_product_request_js_1 = require("../dtos/requests/update-product.request.js");
const catalog_policy_js_1 = require("../policies/catalog.policy.js");
let ProductsController = class ProductsController {
    createProduct;
    listProducts;
    findProductById;
    updateProduct;
    activateProduct;
    deactivateProduct;
    constructor(createProduct, listProducts, findProductById, updateProduct, activateProduct, deactivateProduct) {
        this.createProduct = createProduct;
        this.listProducts = listProducts;
        this.findProductById = findProductById;
        this.updateProduct = updateProduct;
        this.activateProduct = activateProduct;
        this.deactivateProduct = deactivateProduct;
    }
    async list(query) {
        const products = await this.listProducts.execute({
            search: query.search,
            categoryId: query.categoryId,
            productType: query.productType,
            active: query.active,
        });
        return {
            items: product_response_mapper_js_1.ProductResponseMapper.toResponseList(products),
            total: products.length,
        };
    }
    async create(body) {
        const product = await this.createProduct.execute(body);
        return product_response_mapper_js_1.ProductResponseMapper.toResponse(product);
    }
    async get(id) {
        const product = await this.findProductById.execute({ id });
        return product_response_mapper_js_1.ProductResponseMapper.toResponse(product);
    }
    async update(id, body) {
        const product = await this.updateProduct.execute({ id, changes: body });
        return product_response_mapper_js_1.ProductResponseMapper.toResponse(product);
    }
    async activate(id) {
        const product = await this.activateProduct.execute(id);
        return product_response_mapper_js_1.ProductResponseMapper.toResponse(product);
    }
    async deactivate(id) {
        const product = await this.deactivateProduct.execute(id);
        return product_response_mapper_js_1.ProductResponseMapper.toResponse(product);
    }
};
exports.ProductsController = ProductsController;
__decorate([
    (0, common_1.Get)(),
    authorization_1.Can.Anyone(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [list_products_request_js_1.ListProductsQueryDto]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, authorization_1.Can)(catalog_policy_js_1.CatalogPolicy, 'manage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_product_request_js_1.CreateProductDto]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':id'),
    authorization_1.Can.Anyone(),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "get", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, authorization_1.Can)(catalog_policy_js_1.CatalogPolicy, 'manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_product_request_js_1.UpdateProductDto]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "update", null);
__decorate([
    (0, common_1.Post)(':id/activate'),
    (0, common_1.HttpCode)(200),
    (0, authorization_1.Can)(catalog_policy_js_1.CatalogPolicy, 'manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "activate", null);
__decorate([
    (0, common_1.Post)(':id/deactivate'),
    (0, common_1.HttpCode)(200),
    (0, authorization_1.Can)(catalog_policy_js_1.CatalogPolicy, 'manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "deactivate", null);
exports.ProductsController = ProductsController = __decorate([
    (0, common_1.Controller)('products'),
    __metadata("design:paramtypes", [create_product_use_case_js_1.CreateProductUseCase,
        list_products_use_case_js_1.ListProductsUseCase,
        find_product_by_id_use_case_js_1.FindProductByIdUseCase,
        update_product_use_case_js_1.UpdateProductUseCase,
        activate_product_use_case_js_1.ActivateProductUseCase,
        deactivate_product_use_case_js_1.DeactivateProductUseCase])
], ProductsController);
//# sourceMappingURL=products.controller.js.map